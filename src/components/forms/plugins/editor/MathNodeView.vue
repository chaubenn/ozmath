<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, nextTick, watch } from 'vue'
import { NodeViewWrapper, nodeViewProps } from '@tiptap/vue-3'
import { } from 'prosemirror-state'
import type { Node as PMNode } from '@tiptap/pm/model'

declare global { interface Window { MathQuill: any; katex: any; } }

// Use TipTap-provided props to gain access to editor, getPos, etc.
const props = defineProps(nodeViewProps)

const mathElement = ref<HTMLElement>()
const displayElement = ref<HTMLElement>()
const isEditing = ref(false)
let mathField: any = null
let finishing = false
const draftLatex = ref('')
let offSelectionUpdate: any = null

const onLocalKeydown = (e: KeyboardEvent) => {
  if (!isEditing.value) return
  if (e.key === 'Enter' || e.key === 'Escape' || e.key === ' ') {
    e.preventDefault()
    e.stopPropagation()
    finishEdit()
  }
}

// Small debounce utility for edit handler
function debounce<T extends (...args: any[]) => void>(fn: T, delay = 120) {
  let t: any
  return (...args: any[]) => {
    clearTimeout(t)
    t = setTimeout(() => fn(...args), delay)
  }
}

const ensureJQuery = async () => {
  const w = window as any
  if (!w.jQuery) {
    try {
      const jqMod: any = await import('jquery')
      const jq = jqMod?.default || jqMod
      w.jQuery = jq
      w.$ = jq
    } catch {}
  }
}
const loadMathQuill = async () => {
  if (!(window as any).MathQuill) {
    await ensureJQuery()
    await import('mathquill/build/mathquill.css')
    // UMD build attaches MathQuill to window
    await import('mathquill/build/mathquill.js')
    const raw: any = (window as any).MathQuill
    ;(window as any).MathQuill = raw?.getInterface ? raw.getInterface(2) : raw
  }
  return (window as any).MathQuill
}
const loadKatex = async () => {
  if (!window.katex) {
    await import('katex/dist/katex.min.css')
    const k = await import('katex')
    window.katex = k.default
  }
  return window.katex
}

const startEdit = async () => {
  isEditing.value = true
  await nextTick()
  const MQ = await loadMathQuill()
  mathField = MQ.MathField(mathElement.value, {
    spaceBehavesLikeTab: true,
    handlers: {
      // keep latex local during typing; commit on finish to avoid re-renders
      edit: debounce(() => { 
        if (mathField) {
          draftLatex.value = mathField.latex() 
        }
      }),
      enter: () => finishEdit(),
      upOutOf: () => finishEdit(),
      downOutOf: () => finishEdit()
    }
  })
  const initial = (props.node.attrs as any).latex || ''
  draftLatex.value = initial
  mathField.latex(initial)
  mathField.focus()
  // Capture Enter/Escape inside bubble to finish before editor handles it
  // capture=true to intercept before TipTap handles Enter
  mathElement.value?.addEventListener('keydown', onLocalKeydown, true)
  // Auto focus if requested by attribute
  if ((props.node.attrs as any).autoFocus) {
    try { mathField.focus() } catch {}
  }
}
const finishEdit = async () => {
  if (finishing) return
  finishing = true
  if (mathField) {
    const latex = draftLatex.value || mathField.latex()
    props.updateAttributes({ latex })
    mathField = null
  }
  isEditing.value = false
  await nextTick()
  renderDisplay(draftLatex.value)
  // Detach keydown listener now that we're done
  mathElement.value?.removeEventListener('keydown', onLocalKeydown)
  // Move cursor after this node and focus the editor
  try {
    const pos = props.getPos?.()
    if (typeof pos === 'number') {
      const after = pos + props.node.nodeSize
      await nextTick()
      if (props.node.type.name === 'blockMath') {
        // Insert a paragraph after the block and place caret inside by inserting a space
        const chain = props.editor?.chain().focus()
        const ok = chain
          ?.insertContentAt({ from: after, to: after }, { type: 'paragraph' }, { updateSelection: true })
          .insertContentAt(after + 1, { type: 'text', text: ' ' })
          .setTextSelection({ from: after + 2, to: after + 2 })
          .scrollIntoView()
          .run()
        if (!ok) {
          // Fallback: set selection to after and split current block
          props.editor?.chain().focus().setTextSelection(after).splitBlock().scrollIntoView().run()
        }
      } else {
        // Inline math: keep caret immediately after the node with no newline/space
        props.editor?.chain()
          .focus()
          .setTextSelection({ from: after, to: after })
          .scrollIntoView()
          .run()
      }
    } else {
      props.editor?.chain().focus().run()
    }
  } catch {}
  finishing = false
}
const renderDisplay = async (overrideLatex?: string) => {
  if (!displayElement.value) return
  const fromAttrs = (props.node.attrs as any).latex || ''
  const latex = (overrideLatex ?? fromAttrs) as string
  const trimmed = (latex || '').trim()
  if (!trimmed) { displayElement.value.innerHTML = '<span style="color: rgba(var(--v-theme-onSurface), 0.6)">Click to add equation</span>'; return }
  try {
    const katex = await loadKatex()
    katex.render(trimmed, displayElement.value, { throwOnError: false, strict: 'ignore', displayMode: props.node.type.name === 'blockMath' })
  } catch { displayElement.value.textContent = trimmed }
}

// Request the outer MathBuilder modal to open for THIS editor instance only
const requestOpenBuilder = () => {
  const attrs: any = props.node.attrs as any
  const payload = {
    latex: attrs?.latex || '',
    mode: 'inline' as const
  }
  try {
    // Dispatch a scoped custom event from the nearest editor root
    // Find the closest root element that wraps this node view
    let el: HTMLElement | null = (displayElement.value || mathElement.value) as HTMLElement | null
    while (el && !el.classList.contains('tiptap-editor')) {
      el = el.parentElement
    }
    ;(el || window).dispatchEvent(new CustomEvent('ozmath-open-math-builder', { detail: payload, bubbles: true }))
  } catch {}
}
const handleClickOutside = (e: MouseEvent) => {
  if (!isEditing.value || !mathElement.value) return
  const target = e.target as unknown as HTMLElement | null
  if (target && !mathElement.value.contains(target)) finishEdit()
}
const handleKeydown = (e: KeyboardEvent) => {
  if (!isEditing.value) return
  if (e.key === 'Escape') {
    e.preventDefault()
    finishEdit()
  }
}
watch(() => (props.node.attrs as any).latex, () => { if (!isEditing.value) renderDisplay() })
onMounted(async () => {
  renderDisplay()
  document.addEventListener('mousedown', handleClickOutside)
  document.addEventListener('keydown', handleKeydown)
  // If node was inserted with autoFocus, immediately enter edit mode
  if ((props.node.attrs as any)?.autoFocus) {
    await nextTick()
    startEdit()
  }
})
onBeforeUnmount(() => { document.removeEventListener('mousedown', handleClickOutside); document.removeEventListener('keydown', handleKeydown); if (offSelectionUpdate) try { offSelectionUpdate() } catch {}; if (mathField) mathField = null })

// Finish automatically if selection moves away from this node
const onSelectionUpdate = () => {
  if (!isEditing.value || finishing) return
  const pos = props.getPos?.()
  if (typeof pos !== 'number') return
  const from = props.editor?.state.selection.from ?? -1
  const to = props.editor?.state.selection.to ?? -1
  const start = pos
  const end = pos + props.node.nodeSize
  const inside = from >= start && to <= end
  if (!inside) finishEdit()
}

// subscribe to selection updates
watch(() => props.editor, (ed, _, onCleanup) => {
  if (offSelectionUpdate) try { offSelectionUpdate() } catch {}
  if (ed) offSelectionUpdate = (ed as any).on('selectionUpdate', onSelectionUpdate)
  if (onCleanup) onCleanup(() => { if (offSelectionUpdate) try { offSelectionUpdate() } catch {} })
}, { immediate: true })
</script>

<template>
  <NodeViewWrapper :class="['math-node', node.type.name === 'inlineMath' ? 'math-inline' : 'math-block', { 'is-selected': selected, 'is-editing': isEditing }]">
    <span v-if="!isEditing" ref="displayElement" class="math-display" @dblclick.stop.prevent="requestOpenBuilder" />
    <span v-else class="math-editor">
      <span ref="mathElement" class="mq-container" />
    </span>
  </NodeViewWrapper>
</template>

<style>
.math-node { position: relative; cursor: pointer; user-select: none; }
.math-block { display: block; text-align: center; margin: 1em 0; }
.math-inline { display: inline; vertical-align: middle; }
.math-display { padding: 4px 8px; border-radius: 6px; transition: all 0.2s; display: inline-block; min-width: 30px; min-height: 20px; color: rgba(var(--v-theme-onSurface), 0.92); }
.math-node:hover .math-display { background-color: rgba(var(--v-theme-primary), 0.08); }
.math-node.is-selected .math-display { background-color: rgba(var(--v-theme-primary), 0.15); outline: 2px solid rgba(var(--v-theme-primary), 0.3); outline-offset: 2px; }
.math-editor { display: inline-flex; align-items: center; gap: 6px; border: 2px solid rgba(var(--v-theme-primary), 0.5); border-radius: 6px; padding: 2px 4px; background: rgba(var(--v-theme-surface), 1); box-shadow: 0 4px 12px rgba(0,0,0,0.15); min-width: 100px; }
.mq-container .mq-editable-field { border: none !important; box-shadow: none !important; padding: 6px 10px !important; margin: 0 !important; min-width: 80px; font-size: 1.1em; }
.mq-editable-field .mq-cursor { border-color: rgba(var(--v-theme-primary), 1) !important; }
.math-node .katex { color: inherit; }

</style>

