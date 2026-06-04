<script setup lang="ts">
import { ref, watch, onBeforeUnmount, onMounted } from 'vue';
import { useEditor, EditorContent, VueNodeViewRenderer } from '@tiptap/vue-3';
import StarterKit from '@tiptap/starter-kit';
import TaskList from '@tiptap/extension-task-list';
import TaskItem from '@tiptap/extension-task-item';
import Highlight from '@tiptap/extension-highlight';
import InlineMath from '@/components/forms/plugins/editor/InlineMath';
import MathNodeView from '@/components/forms/plugins/editor/MathNodeView.vue';
import EditorMenubar from '@/components/forms/plugins/editor/EditorMenubar.vue';
import MathBuilderModal from '@/components/forms/plugins/editor/MathBuilderModal.vue';

interface Props {
  modelValue: string;
  placeholder?: string;
  readonly?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: 'Start writing your answer...',
  readonly: false
});

const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();

const editor = useEditor({
  content: props.modelValue,
  extensions: [
    StarterKit,
    TaskList,
    TaskItem.configure({ nested: true }),
    Highlight,
    InlineMath.extend({
      addNodeView() { return VueNodeViewRenderer(MathNodeView as any); }
    }),
  ],
  editorProps: {
    attributes: {
      class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none',
      'data-placeholder': props.placeholder,
    },
  },
  onUpdate: ({ editor }) => {
    emit('update:modelValue', editor.getHTML());
  },
  editable: !props.readonly,
});

// Math shortcuts
const handleKeyDown = (e: KeyboardEvent) => {
  if (!editor.value || props.readonly) return;
  // Only react if THIS editor is focused (avoid multi-editor triggers)
  if (!editor.value.isFocused) return;
  if (e.altKey && !e.shiftKey && e.key.toLowerCase() === 'm') {
    e.preventDefault();
    // Check if we're on an existing math node first
    const existing = getSelectedMathLatex();
    if (existing && existing.latex) {
      openMathBuilder();
    } else {
      editor.value.chain().focus().insertInlineMath({ latex: '' }).run();
    }
  }
  if (e.altKey && e.shiftKey && e.key.toLowerCase() === 'm') {
    e.preventDefault();
    openMathBuilder();
  }
  // Enter key on math nodes opens builder
  if (e.key === 'Enter' && !e.shiftKey) {
    const existing = getSelectedMathLatex();
    if (existing && existing.latex) {
      e.preventDefault();
      openMathBuilder();
    }
  }
};

// Watch for external changes to modelValue
watch(() => props.modelValue, (newValue) => {
  if (editor.value && editor.value.getHTML() !== newValue) {
    editor.value.commands.setContent(newValue, false);
  }
});

// Watch for readonly changes
watch(() => props.readonly, (newValue) => {
  if (editor.value) {
    editor.value.setEditable(!newValue);
  }
});

onBeforeUnmount(() => {
  editor.value?.destroy();
  document.removeEventListener('keydown', handleKeyDown);
  const el = rootEl.value as any;
  if (el && el._ozHandler) {
    el.removeEventListener('ozmath-open-math-builder', el._ozHandler);
    delete el._ozHandler;
  }
});

watch(editor, (ed) => { if (ed) document.addEventListener('keydown', handleKeyDown); });

// Math Builder Modal state and handlers
const mathOpen = ref(false);
const mathLatex = ref('');
const mathMode = ref<'inline'>('inline');

// Debounce timeout for preventing duplicate events
let eventDebounceTimeout: any = null;

// Root element ref to SCOPE events per editor instance
const rootEl = ref<HTMLElement | null>(null);

onMounted(() => {
  const el = rootEl.value;
  if (!el) return;
  const handler = (e: any) => {
    // Prevent opening if already open
    if (mathOpen.value) return;
    // Debounce to avoid duplicates from bubbling
    if (eventDebounceTimeout) clearTimeout(eventDebounceTimeout);
    eventDebounceTimeout = setTimeout(() => {
      const detail = e?.detail || {};
      // Force inline-only mode regardless of payload
      mathMode.value = 'inline';
      mathLatex.value = detail.latex || '';
      mathOpen.value = true;
      eventDebounceTimeout = null;
    }, 80);
  };
  el.addEventListener('ozmath-open-math-builder', handler as EventListener);
  // store for cleanup
  (el as any)._ozHandler = handler;
});

function getSelectedMathLatex(): { latex: string; mode: 'inline' } | null {
  const ed = editor.value;
  if (!ed) return null;
  const state = ed.state;
  const pos = state.selection.from;
  
  // Check if we're inside or adjacent to a math node
  const checkMathNode = (node: any) => {
    if (node && node.type.name === 'inlineMath') {
      return { 
        latex: (node.attrs as any)?.latex || '', 
        mode: 'inline' as const 
      };
    }
    return null;
  };
  
  // Try exact position
  const nodeAt = state.doc.nodeAt(pos);
  let result = checkMathNode(nodeAt);
  if (result) return result;
  
  // Try before position
  const before = pos > 0 ? state.doc.nodeAt(pos - 1) : null;
  result = checkMathNode(before);
  if (result) return result;
  
  // Try after position
  const after = state.doc.nodeAt(pos + 1);
  result = checkMathNode(after);
  if (result) return result;
  
  // Check if we're actively editing an inline math node
  if (ed.isActive('inlineMath')) {
    const { $from } = state.selection;
    let foundMathNode: { latex: string; mode: 'inline' } | null = null;
    
    // Search in a wider range around the cursor
    const searchStart = Math.max(0, $from.pos - 10);
    const searchEnd = Math.min(state.doc.nodeSize - 2, $from.pos + 10);
    
    $from.doc.nodesBetween(searchStart, searchEnd, (node, pos) => {
      if ((node.type.name === 'inlineMath') && !foundMathNode) {
        // Check if cursor is within this node
        if (pos <= $from.pos && $from.pos <= pos + node.nodeSize) {
          foundMathNode = {
            latex: (node.attrs as any)?.latex || '',
            mode: 'inline' as const
          };
        }
      }
    });
    
    if (foundMathNode) return foundMathNode;
  }
  
  return null;
}

function openMathBuilder(opts?: { mode?: 'inline'; snippet?: string }) {
  const existing = getSelectedMathLatex();
  
  mathMode.value = 'inline';
  
  if (opts?.snippet) {
    // Adding a snippet
    const initial = (existing?.latex || '') + (existing?.latex ? ' ' : '') + opts.snippet;
    mathLatex.value = initial;
  } else {
    // Opening for edit or new
    mathLatex.value = existing?.latex || '';
  }
  
  
  mathOpen.value = true;
}

function onMathConfirm(payload: { latex: string; mode: 'inline' }) {
  const ed = editor.value;
  if (!ed) return;
  // Try updating current inline math node if selection is on one
  if (ed.isActive('inlineMath')) {
    const ok = ed.chain().focus().updateAttributes('inlineMath', { latex: payload.latex }).run();
    if (ok) return;
  }
  // Otherwise insert new inline math
  ed.chain().focus().insertInlineMath({ latex: payload.latex }).run();
}
</script>

<template>
  <div class="tiptap-editor" ref="rootEl">
    <div v-if="!readonly && editor">
      <EditorMenubar :editor="editor" :open-math-builder="(opts:any)=>openMathBuilder(opts)" />
    </div>
    
    <div class="editor-content">
      <EditorContent :editor="editor" />
    </div>

    <MathBuilderModal
      :open="mathOpen"
      :initial-latex="mathLatex"
      :mode="mathMode"
      @update:open="(v:boolean)=>{ mathOpen = v }"
      @confirm="onMathConfirm"
      @cancel="() => { /* noop */ }"
    />
  </div>
</template>

<style scoped>
.tiptap-editor {
  border: 1px solid rgba(var(--v-theme-borderLight), 0.3);
  border-radius: 8px;
  overflow: hidden;
}

.editor-content {
  padding: 12px;
  min-height: 120px;
  background-color: rgba(var(--v-theme-surface), 1);
}

.editor-content :deep(.ProseMirror) {
  outline: none;
  min-height: 100px;
}

.editor-content :deep(.ProseMirror p.is-editor-empty:first-child::before) {
  color: rgba(var(--v-theme-onSurface), 0.4);
  content: attr(data-placeholder);
  float: left;
  height: 0;
  pointer-events: none;
}

.editor-content :deep(.ProseMirror p) {
  margin: 0.5em 0;
}

.editor-content :deep(.ProseMirror h1) {
  font-size: 1.5em;
  font-weight: bold;
  margin: 0.5em 0;
}

.editor-content :deep(.ProseMirror h2) {
  font-size: 1.3em;
  font-weight: bold;
  margin: 0.5em 0;
}

.editor-content :deep(.ProseMirror ul),
.editor-content :deep(.ProseMirror ol) {
  margin: 0.5em 0;
  padding-left: 1.5em;
}

.editor-content :deep(.ProseMirror li) {
  margin: 0.2em 0;
}

.editor-content :deep(.ProseMirror mark) {
  background-color: rgba(var(--v-theme-warning), 0.3);
  padding: 0.1em 0.2em;
  border-radius: 0.2em;
}

.editor-content :deep(.ProseMirror code) {
  background-color: rgba(var(--v-theme-surface), 0.8);
  padding: 0.1em 0.2em;
  border-radius: 0.2em;
  font-family: monospace;
}

.editor-content :deep(.ProseMirror pre) {
  background-color: rgba(var(--v-theme-surface), 0.8);
  padding: 1em;
  border-radius: 0.5em;
  overflow-x: auto;
}

.editor-content :deep(.ProseMirror pre code) {
  background-color: transparent;
  padding: 0;
}

.editor-content :deep(.ProseMirror blockquote) {
  border-left: 4px solid rgba(var(--v-theme-primary), 0.5);
  margin: 1em 0;
  padding-left: 1em;
  font-style: italic;
}

.editor-content :deep(.ProseMirror hr) {
  border: none;
  border-top: 2px solid rgba(var(--v-theme-borderLight), 0.3);
  margin: 1em 0;
}
</style>
