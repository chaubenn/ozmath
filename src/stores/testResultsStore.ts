import { defineStore } from 'pinia';
import { ref } from 'vue';

export interface SavedTestResult {
  id: string;
  user_id: string;
  subject: 'methods' | 'specialist';
  title: string | null;
  completed_at: string;
  total_marks: number;
  max_marks: number;
  answers: Record<string, any>;
  problems: any[];
}

// localStorage helper functions
function getTestResults(): SavedTestResult[] {
  try {
    const cached = localStorage.getItem('ozmath_test_results');
    return cached ? JSON.parse(cached) : [];
  } catch {
    return [];
  }
}

function saveTestResults(tests: SavedTestResult[]) {
  try {
    localStorage.setItem('ozmath_test_results', JSON.stringify(tests));
  } catch (error) {
    console.error('Error saving test results:', error);
  }
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export const useTestResultsStore = defineStore('testResults', () => {
  const loading = ref(false);
  const error = ref<string | null>(null);
  const results = ref<SavedTestResult[]>([]);

  function fetchAll() {
    loading.value = true;
    error.value = null;
    try {
      const allTests = getTestResults();
      results.value = allTests.sort((a, b) => 
        new Date(b.completed_at).getTime() - new Date(a.completed_at).getTime()
      );
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch test results';
    } finally {
      loading.value = false;
    }
  }

  function saveTest(payload: {
    subject: 'methods' | 'specialist';
    title?: string | null;
    total_marks: number;
    max_marks: number;
    answers: Record<string, any>;
    problems: any[];
    completed_at?: string;
  }): SavedTestResult {
    const allTests = getTestResults();
    const newTest: SavedTestResult = {
      id: generateId(),
      user_id: 'local', // No user ID needed for local storage
      subject: payload.subject,
      title: payload.title ?? defaultTitle(payload.subject, payload.problems),
      total_marks: payload.total_marks,
      max_marks: payload.max_marks,
      answers: payload.answers,
      problems: payload.problems,
      completed_at: payload.completed_at || new Date().toISOString()
    };
    
    allTests.push(newTest);
    saveTestResults(allTests);
    results.value = allTests.sort((a, b) => 
      new Date(b.completed_at).getTime() - new Date(a.completed_at).getTime()
    );
    
    return newTest;
  }
  
  function logTestSubmission(payload: {
    test_id: string;
    subject: 'methods' | 'specialist';
    problems: any[];
    answers: Record<string, any>;
    total_marks: number;
    max_marks: number;
  }) {
    // Get existing attempts
    let attempts: any[] = [];
    try {
      const cached = localStorage.getItem('ozmath_problem_attempts');
      attempts = cached ? JSON.parse(cached) : [];
    } catch {
      attempts = [];
    }
    
    // Log each problem as an individual attempt for stats
    for (const problem of payload.problems) {
      const answer = payload.answers[problem.id];
      if (answer) {
        const isCorrect = problem.type === 'multiple-choice' 
          ? answer.answer === problem.solution
          : answer.marks === problem.marks;
        
        const attemptData: any = {
          id: generateId(),
          user_id: 'local',
          problem_id: String(problem.id),
          subject: payload.subject === 'methods' ? 'math-methods' : 'specialist-maths',
          correct: isCorrect,
          selected: answer.answer || null,
          written: answer.writtenAnswers ? JSON.stringify(answer.writtenAnswers) : null,
          ai_marks: answer.marks || null,
          ai_total: problem.marks || null,
          created_at: new Date().toISOString()
        };
        
        attempts.push(attemptData);
      }
    }
    
    // Save back to localStorage
    try {
      localStorage.setItem('ozmath_problem_attempts', JSON.stringify(attempts));
    } catch (error) {
      console.error('Error saving problem attempts:', error);
    }
  }

  function updateTitle(id: string, title: string) {
    const allTests = getTestResults();
    const test = allTests.find(t => t.id === id);
    if (test) {
      test.title = title;
      saveTestResults(allTests);
      // Update local state
      const row = results.value.find(r => r.id === id);
      if (row) row.title = title;
    }
  }

  function deleteResult(id: string) {
    const allTests = getTestResults();
    const filtered = allTests.filter(t => t.id !== id);
    saveTestResults(filtered);
    results.value = results.value.filter(r => r.id !== id);
  }

  function applyWrittenOverride(id: string, problemId: number, updates: { marks?: number; partMarks?: Record<string, number> }) {
    const allTests = getTestResults();
    const test = allTests.find(t => t.id === id);
    if (!test) throw new Error('Test not found');
    
    const answers = test.answers || {};
    const problems = test.problems || [];

    const current = answers[problemId] || {};
    const next = { ...current };
    if (typeof updates.marks === 'number') next.marks = updates.marks;
    if (updates.partMarks) next.partMarks = updates.partMarks;
    answers[problemId] = next;

    // recompute totals
    let total = 0; let max = 0;
    for (const p of problems) {
      const ans = answers[p.id];
      if (p.type === 'written') {
        if (ans?.marks != null) total += ans.marks;
        max += p.marks || 0;
      } else {
        if (ans?.answer === p.solution) total += 1;
        max += 1;
      }
    }

    test.answers = answers;
    test.total_marks = total;
    test.max_marks = max;
    saveTestResults(allTests);
    
    // Update local state
    const row = results.value.find(r => r.id === id);
    if (row) {
      row.answers = answers;
      row.total_marks = total;
      row.max_marks = max;
    }
  }

  function defaultTitle(subject: 'methods' | 'specialist', problems: any[]): string {
    // infer year/mode from first problem id
    if (!problems?.length) return subject === 'methods' ? 'Methods Test' : 'Specialist Test';
    const pid = problems[0].id as number;
    const year = Math.floor(pid / 1000);
    const modeDigit = Math.floor(pid / 100) % 10;
    const mode = modeDigit === 1 ? 'TF' : 'TA';
    return `${subject === 'methods' ? 'Methods' : 'Specialist'} ${year} ${mode}`;
  }

  return { loading, error, results, fetchAll, saveTest, updateTitle, deleteResult, applyWrittenOverride };
});


