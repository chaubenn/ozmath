<script setup lang="ts">
import { ref, watch, onMounted, nextTick, computed } from 'vue';
import MatrixEditorModal from './MatrixEditorModal.vue';

type MathMode = 'inline';

declare global { interface Window { MathQuill: any; katex: any; jQuery: any; $: any } }

const props = defineProps<{
  open: boolean;
  initialLatex?: string;
  mode?: MathMode;
}>();

const emit = defineEmits<{
  (e: 'update:open', value: boolean): void;
  (e: 'confirm', payload: { latex: string; mode: MathMode }): void;
  (e: 'cancel'): void;
}>();

const localOpen = ref(false);
const latex = ref('');
const mode = ref<MathMode>('inline');
const previewEl = ref<HTMLElement | null>(null);
const mathEl = ref<HTMLElement | null>(null);
let mathField: any = null;
let isInitializing = false;

// Matrix editor modal state
const matrixModalOpen = ref(false);
const editingMatrixLatex = ref('');

const sections = computed(() => [
  {
    name: 'Structures',
    items: [
      { label: 'Fraction', insert: '\\frac{a}{b}' },
      { label: 'Sqrt', insert: '\\sqrt{a}' },
      { label: 'n-th Root', insert: '\\sqrt[n]{a}' },
      { label: 'Superscript', insert: 'a^{b}' },
      { label: 'Subscript', insert: 'a_{i}' },
      { label: 'Paren Group', insert: '\\left( a \\right)' },
    ],
  },
  {
    name: 'Operators',
    items: [
      { label: 'Integral', insert: '\\int_{a}^{b} f(x)\\,dx' },
      { label: 'Double Integral', insert: '\\iint_{D} f(x,y)\\,dA' },
      { label: 'Sum', insert: '\\sum_{i=1}^{n} a_i' },
      { label: 'Product', insert: '\\prod_{i=1}^{n} a_i' },
      { label: 'Limit', insert: '\\lim_{x \\to \\infty} f(x)' },
      { label: 'Log', insert: '\\log x' },
      { label: 'Ln', insert: '\\ln x' },
    ],
  },
  {
    name: 'Relations & Symbols',
    items: [
      { label: '=', insert: '=' },
      { label: '≠', insert: '\\neq' },
      { label: '<', insert: '<' },
      { label: '≤', insert: '\\leq' },
      { label: '>', insert: '>' },
      { label: '≥', insert: '\\geq' },
      { label: '⋅', insert: '\\cdot' },
      { label: '×', insert: '\\times' },
      { label: '÷', insert: '\\div' },
      { label: '→', insert: '\\to' },
      { label: '⇒', insert: '\\Rightarrow' },
    ],
  },
  {
    name: 'Greek',
    items: [
      { label: 'α', insert: '\\alpha' },
      { label: 'β', insert: '\\beta' },
      { label: 'γ', insert: '\\gamma' },
      { label: 'Δ', insert: '\\Delta' },
      { label: 'θ', insert: '\\theta' },
      { label: 'λ', insert: '\\lambda' },
      { label: 'μ', insert: '\\mu' },
      { label: 'π', insert: '\\pi' },
      { label: 'σ', insert: '\\sigma' },
      { label: 'Ω', insert: '\\Omega' },
    ],
  },
  {
    name: 'Matrices',
    items: [
      { label: '2×2 [brackets]', insert: '\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}', type: 'matrix' },
      { label: '3×3 [brackets]', insert: '\\begin{bmatrix}a&b&c\\\\d&e&f\\\\g&h&i\\end{bmatrix}', type: 'matrix' },
      { label: '2×2 (parens)', insert: '\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}', type: 'matrix' },
      { label: 'Matrix Editor', insert: 'MATRIX_EDITOR', type: 'special' },
    ],
  },
]);

const ensureJQuery = async () => {
  const w = window as any;
  if (!w.jQuery) {
    try {
      const jqMod: any = await import('jquery');
      const jq = jqMod?.default || jqMod;
      w.jQuery = jq;
      w.$ = jq;
    } catch {}
  }
};

const loadMathQuill = async () => {
  if (!(window as any).MathQuill) {
    await ensureJQuery();
    await import('mathquill/build/mathquill.css');
    await import('mathquill/build/mathquill.js');
    const raw: any = (window as any).MathQuill;
    (window as any).MathQuill = raw?.getInterface ? raw.getInterface(2) : raw;
  }
  return (window as any).MathQuill;
};

const loadKatex = async () => {
  if (!(window as any).katex) {
    await import('katex/dist/katex.min.css');
    const mod = await import('katex');
    (window as any).katex = mod.default || (mod as any);
  }
  return (window as any).katex;
};

const renderPreview = async () => {
  if (!previewEl.value) return;
  const kx = await loadKatex();
  try {
    const displayMode = false;
    const content = (latex.value || '').trim();
    if (!content) {
      previewEl.value.innerHTML = '<span style="color: rgba(var(--v-theme-onSurface), 0.6)">Preview</span>';
      return;
    }
    kx.render(content, previewEl.value, { throwOnError: false, strict: 'ignore', displayMode });
  } catch (e) {
    previewEl.value.textContent = latex.value;
  }
};

function normalizeSnippetForMathQuill(snippet: string): string {
  // No normalization needed - Learnosity MathQuill fork supports matrices natively
  return snippet;
}

function appendToLatex(snippet: string) {
  
  // Handle special actions
  if (snippet === 'MATRIX_EDITOR') {
    openMatrixEditor();
    return;
  }
  
  
  
  if (mathField) {
    
    
    try {
      // Method 1: Try different approaches based on content
      if (snippet.includes('\\int_')) {
        
        // For integrals, write step by step for better MathQuill compatibility
        mathField.write('\\int');
        mathField.write('_');
        mathField.write('{a}');
        mathField.write('^');
        mathField.write('{b}');
        mathField.write(' f(x)\\,dx');
        latex.value = mathField.latex();
      } else if (snippet.includes('\\left') || snippet.includes('matrix')) {
        
        mathField.cmd(snippet);
        latex.value = mathField.latex();
      } else {
        
        mathField.write(snippet);
        latex.value = mathField.latex();
      }
      
      
      
      // If latex is empty, try alternative methods
      if (!latex.value || latex.value.trim() === '') {
        
        mathField.typedText(snippet);
        latex.value = mathField.latex();
        
        
        // If still empty, try direct latex manipulation
        if (!latex.value || latex.value.trim() === '') {
          
          const currentLatex = mathField.latex();
          const newLatex = (currentLatex || '') + snippet;
          mathField.latex(newLatex);
          latex.value = newLatex;
          
        }
      }
      
      mathField.focus();
      renderPreview();
      
    } catch (e) {
      
      
      // Final fallback - just update the reactive value and preview
      latex.value = (latex.value || '') + snippet;
      
      renderPreview();
    }
  } else {
    
    latex.value = (latex.value || '') + snippet;
    renderPreview();
  }
}

function openMatrixEditor() {
  editingMatrixLatex.value = '';
  matrixModalOpen.value = true;
}

function onMatrixConfirm(matrixLatex: string) {
  
  appendToLatex(matrixLatex);
}

function close() {
  emit('update:open', false);
  emit('cancel');
}

function confirmInsert() {
  emit('confirm', { latex: latex.value, mode: mode.value });
  emit('update:open', false);
}

watch(() => props.open, async (val) => {
  
  // Prevent multiple rapid state changes
  if (isInitializing) {
    
    return;
  }
  
  localOpen.value = val;
  if (val) {
    isInitializing = true;
    // Reset state when opening
    latex.value = props.initialLatex ?? '';
    mode.value = props.mode ?? 'inline';
    
    // Reset preview immediately
    if (previewEl.value) {
      try { previewEl.value.innerHTML = '<span style="color: rgba(var(--v-theme-onSurface), 0.6)">Preview</span>'; } catch {}
    }
    // Ensure dialog DOM content is mounted before creating MathQuill
    let attempts = 0;
    while (!mathEl.value && attempts < 8) {
      await nextTick();
      attempts += 1;
    }
    await initMathQuill();
    // Ensure the initial latex is applied to the MathField
    try { if (mathField) { mathField.latex(latex.value || ''); mathField.focus(); } } catch {}
    renderPreview();
    isInitializing = false;
  } else {
    
    // Clear state when closing
    if (mathField) {
      try {
        mathField.latex('');
      } catch {}
      mathField = null;
    }
    latex.value = '';
    if (previewEl.value) {
      try { previewEl.value.innerHTML = ''; } catch {}
    }
    isInitializing = false;
  }
}, { flush: 'post' });

// Keep MathQuill in sync if the initialLatex prop changes while open
watch(() => props.initialLatex, (val) => {
  if (!props.open) return;
  latex.value = val ?? '';
  try { if (mathField) { mathField.latex(latex.value || ''); } } catch {}
  renderPreview();
});

watch([latex, mode], () => { renderPreview(); });

onMounted(async () => { 
  if (props.open) { 
    latex.value = props.initialLatex ?? ''; 
    mode.value = props.mode ?? 'inline'; 
    await nextTick();
    await initMathQuill();
    renderPreview(); 
  } 
});

async function initMathQuill() {
  try {
    
    const MQ = await loadMathQuill();
    
    
    if (!mathEl.value) {
      
      return;
    }
    
    // Clear the element first
    mathEl.value.innerHTML = '';
    
    
    mathField = MQ.MathField(mathEl.value, {
      spaceBehavesLikeTab: true,
      handlers: {
        edit: () => { 
          // Only update if we're not in the middle of programmatic changes
          setTimeout(() => {
            if (mathField) {
              const currentLatex = mathField.latex();
              if (currentLatex !== latex.value) {
                
                latex.value = currentLatex;
                renderPreview();
              }
            }
          }, 10);
        },
        enter: () => {},
      },
    });
    
    
    
    // Set initial content with proper delay and error handling
    setTimeout(() => {
      if (mathField) {
        const initial = latex.value || '';
        
        try {
          mathField.latex(initial);
          mathField.focus();
          
        } catch (e) {
          
        }
      }
    }, 100);
    
  } catch (e) {
    
  }
}
</script>

<template>
  <v-dialog :model-value="open" @update:modelValue="(v:boolean)=>emit('update:open', v)" max-width="900">
    <v-card>
      <v-card-title class="d-flex align-center justify-space-between">
        <div class="d-flex align-center" style="gap: 8px;">
          <span>Math Builder</span>
          <!-- Inline only -->
        </div>
        <v-btn icon="mdi-close" variant="text" @click="close" />
      </v-card-title>
      <v-card-text>
        <div class="d-flex flex-column" style="gap: 12px;">
          <div class="palette">
            <div v-for="section in sections" :key="section.name" class="mb-2">
              <div class="text-caption mb-1" style="opacity:0.8">{{ section.name }}</div>
              <div class="d-flex flex-wrap" style="gap: 6px;">
                <v-btn
                  v-for="item in section.items"
                  :key="item.label"
                  size="small"
                  variant="tonal"
                  @click="appendToLatex(item.insert)"
                >{{ item.label }}</v-btn>
              </div>
            </div>
          </div>

          <div class="d-flex flex-row" style="gap: 12px; align-items: stretch;">
            <div class="mq-wrapper flex-grow-1">
              <div ref="mathEl" class="mq-container" />
            </div>
            <div class="preview flex-grow-1">
              <div ref="previewEl" class="preview-box" />
            </div>
          </div>
        </div>
      </v-card-text>
      <v-card-actions class="justify-end">
        <v-btn variant="text" @click="close">Cancel</v-btn>
        <v-btn color="primary" variant="flat" :disabled="!latex || !latex.trim()" @click="confirmInsert">Insert</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>

  <!-- Matrix Editor Modal -->
  <MatrixEditorModal
    :open="matrixModalOpen"
    :initial-latex="editingMatrixLatex"
    @update:open="(v:boolean)=>{ matrixModalOpen = v }"
    @confirm="onMatrixConfirm"
    @cancel="() => { /* noop */ }"
  />
  
</template>

<style scoped>
.preview-box { min-height: 140px; padding: 12px; border: 1px solid rgba(var(--v-theme-borderLight), 0.3); border-radius: 8px; background: rgba(var(--v-theme-surface), 1); overflow-x: auto; }
.palette { border: 1px dashed rgba(var(--v-theme-borderLight), 0.4); border-radius: 8px; padding: 8px; }
.mq-container :deep(.mq-editable-field) { min-height: 140px; padding: 10px 12px; border: 1px solid rgba(var(--v-theme-borderLight), 0.3); border-radius: 8px; background: rgba(var(--v-theme-surface), 1); }
.mq-container :deep(.mq-editable-field), .mq-container :deep(.mq-editable-field *) { font-size: 16px; }
</style>


