<script setup lang="ts">
import { ref, computed, watch, nextTick } from 'vue';

interface MatrixCell {
  value: string;
}

const props = defineProps<{
  open: boolean;
  initialLatex?: string;
}>();

const emit = defineEmits<{
  (e: 'update:open', value: boolean): void;
  (e: 'confirm', latex: string): void;
  (e: 'cancel'): void;
}>();

const matrixType = ref<'bmatrix' | 'pmatrix' | 'vmatrix' | 'Vmatrix' | 'array'>('bmatrix');
const rows = ref(2);
const cols = ref(2);
const cells = ref<MatrixCell[][]>([]);
const previewEl = ref<HTMLElement | null>(null);

// Initialize cells grid
const initializeCells = () => {
  cells.value = Array(rows.value).fill(null).map(() => 
    Array(cols.value).fill(null).map(() => ({ value: '' }))
  );
};

// Parse existing matrix LaTeX to populate cells
const parseMatrixLatex = (latex: string) => {
  if (!latex) return;
  
  // Extract matrix content and type
  let content = '';
  if (latex.includes('\\begin{bmatrix}')) {
    matrixType.value = 'bmatrix';
    content = latex.match(/\\begin\{bmatrix\}(.*?)\\end\{bmatrix\}/s)?.[1] || '';
  } else if (latex.includes('\\begin{pmatrix}')) {
    matrixType.value = 'pmatrix';
    content = latex.match(/\\begin\{pmatrix\}(.*?)\\end\{pmatrix\}/s)?.[1] || '';
  } else if (latex.includes('\\begin{vmatrix}')) {
    matrixType.value = 'vmatrix';
    content = latex.match(/\\begin\{vmatrix\}(.*?)\\end\{vmatrix\}/s)?.[1] || '';
  } else if (latex.includes('\\begin{array}')) {
    matrixType.value = 'array';
    content = latex.match(/\\begin\{array\}\{.*?\}(.*?)\\end\{array\}/s)?.[1] || '';
  }
  
  if (content) {
    const rowData = content.split('\\\\').map(row => row.trim()).filter(row => row);
    rows.value = Math.max(rowData.length, 1);
    cols.value = Math.max(rowData[0]?.split('&').length || 1, 1);
    
    initializeCells();
    
    rowData.forEach((row, i) => {
      const cellData = row.split('&').map(cell => cell.trim());
      cellData.forEach((cellValue, j) => {
        if (cells.value[i] && cells.value[i][j]) {
          cells.value[i][j].value = cellValue;
        }
      });
    });
  } else {
    initializeCells();
  }
};

// Load KaTeX for preview rendering
const loadKatex = async () => {
  if (!(window as any).katex) {
    await import('katex/dist/katex.min.css');
    const mod = await import('katex');
    (window as any).katex = mod.default || (mod as any);
  }
  return (window as any).katex;
};

// Render preview using KaTeX
const renderPreview = async () => {
  if (!previewEl.value) return;
  const latex = generateLatex.value;
  
  try {
    const kx = await loadKatex();
    const content = latex.trim();
    if (!content) {
      previewEl.value.innerHTML = '<span style="color: rgba(var(--v-theme-onSurface), 0.6)">Matrix preview</span>';
      return;
    }
    kx.render(content, previewEl.value, { throwOnError: false, strict: 'ignore', displayMode: true });
  } catch (e) {
    previewEl.value.textContent = latex;
  }
};

// Generate LaTeX from current cells
const generateLatex = computed(() => {
  const matrixContent = cells.value
    .map(row => row.map(cell => cell.value || '').join(' & '))
    .join(' \\\\ ');
  
  switch (matrixType.value) {
    case 'bmatrix':
      return `\\begin{bmatrix}${matrixContent}\\end{bmatrix}`;
    case 'pmatrix':
      return `\\begin{pmatrix}${matrixContent}\\end{pmatrix}`;
    case 'vmatrix':
      return `\\begin{vmatrix}${matrixContent}\\end{vmatrix}`;
    case 'Vmatrix':
      return `\\begin{Vmatrix}${matrixContent}\\end{Vmatrix}`;
    case 'array':
      const colSpec = 'c'.repeat(cols.value);
      return `\\left[\\begin{array}{${colSpec}}${matrixContent}\\end{array}\\right]`;
    default:
      return `\\begin{bmatrix}${matrixContent}\\end{bmatrix}`;
  }
});

// Watch for size changes
watch([rows, cols], async () => {
  const oldCells = [...cells.value];
  initializeCells();
  
  // Preserve existing cell values
  for (let i = 0; i < Math.min(oldCells.length, rows.value); i++) {
    for (let j = 0; j < Math.min(oldCells[i]?.length || 0, cols.value); j++) {
      if (oldCells[i] && oldCells[i][j] && cells.value[i] && cells.value[i][j]) {
        cells.value[i][j].value = oldCells[i][j].value;
      }
    }
  }
  
  await nextTick();
  renderPreview();
});

// Watch for modal open
watch(() => props.open, async (val) => {
  if (val) {
    if (props.initialLatex) {
      parseMatrixLatex(props.initialLatex);
    } else {
      initializeCells();
    }
    await nextTick();
    renderPreview();
  }
});

// Watch for cell changes and matrix type changes
watch([cells, matrixType], async () => {
  await nextTick();
  renderPreview();
}, { deep: true });

function close() {
  emit('update:open', false);
  emit('cancel');
}

function confirm() {
  emit('confirm', generateLatex.value);
  emit('update:open', false);
}

function addRow() {
  rows.value++;
}

function removeRow() {
  if (rows.value > 1) rows.value--;
}

function addCol() {
  cols.value++;
}

function removeCol() {
  if (cols.value > 1) cols.value--;
}

// Initialize on mount
initializeCells();
</script>

<template>
  <v-dialog :model-value="open" @update:modelValue="(v:boolean)=>emit('update:open', v)" max-width="700">
    <v-card>
      <v-card-title class="d-flex align-center justify-space-between">
        <span>Matrix Editor</span>
        <v-btn icon="mdi-close" variant="text" @click="close" />
      </v-card-title>
      
      <v-card-text>
        <div class="d-flex flex-column" style="gap: 16px;">
          <!-- Matrix Type and Size Controls -->
          <div class="d-flex align-center" style="gap: 16px; flex-wrap: wrap;">
            <v-select
              v-model="matrixType"
              label="Type"
              :items="[
                { title: 'Square brackets []', value: 'bmatrix' },
                { title: 'Parentheses ()', value: 'pmatrix' },
                { title: 'Single bars ||', value: 'vmatrix' },
                { title: 'Double bars ||||', value: 'Vmatrix' },
                { title: 'Array format', value: 'array' }
              ]"
              variant="outlined"
              density="compact"
              style="min-width: 180px;"
            />
            
            <div class="d-flex align-center" style="gap: 8px;">
              <span class="text-caption">Rows:</span>
              <v-btn icon="mdi-minus" size="small" variant="outlined" @click="removeRow" :disabled="rows <= 1" />
              <span class="text-body-2" style="min-width: 20px; text-align: center;">{{ rows }}</span>
              <v-btn icon="mdi-plus" size="small" variant="outlined" @click="addRow" :disabled="rows >= 5" />
            </div>
            
            <div class="d-flex align-center" style="gap: 8px;">
              <span class="text-caption">Cols:</span>
              <v-btn icon="mdi-minus" size="small" variant="outlined" @click="removeCol" :disabled="cols <= 1" />
              <span class="text-body-2" style="min-width: 20px; text-align: center;">{{ cols }}</span>
              <v-btn icon="mdi-plus" size="small" variant="outlined" @click="addCol" :disabled="cols >= 5" />
            </div>
          </div>
          
          <!-- Matrix Grid -->
          <div class="matrix-grid" :style="{ gridTemplateColumns: `repeat(${cols}, 1fr)` }">
            <template v-for="(row, i) in cells" :key="`row-${i}`">
              <v-text-field
                v-for="(cell, j) in row"
                :key="`cell-${i}-${j}`"
                v-model="cell.value"
                variant="outlined"
                density="compact"
                hide-details
                :placeholder="`(${i+1},${j+1})`"
                class="matrix-cell"
              />
            </template>
          </div>
          
          <!-- Preview -->
          <div class="preview-section">
            <div class="text-caption mb-2">Preview:</div>
            <div ref="previewEl" class="preview-rendered" />
            <div class="preview-latex mt-2">{{ generateLatex }}</div>
          </div>
        </div>
      </v-card-text>
      
      <v-card-actions class="justify-end">
        <v-btn variant="text" @click="close">Cancel</v-btn>
        <v-btn color="primary" variant="flat" @click="confirm">Insert Matrix</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style scoped>
.matrix-grid {
  display: grid;
  gap: 8px;
  max-width: 100%;
  overflow-x: auto;
}

.matrix-cell {
  min-width: 80px;
}

.preview-section {
  border: 1px dashed rgba(var(--v-theme-borderLight), 0.4);
  border-radius: 8px;
  padding: 12px;
  background: rgba(var(--v-theme-surface), 0.5);
}

.preview-rendered {
  min-height: 60px;
  padding: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(var(--v-theme-borderLight), 0.2);
  border-radius: 4px;
  background: rgba(var(--v-theme-surface), 1);
}

.preview-latex {
  font-family: monospace;
  font-size: 12px;
  word-break: break-all;
  color: rgba(var(--v-theme-onSurface), 0.6);
  opacity: 0.8;
}
</style>
