<template>
  <div v-if="modelValue" class="formula-modal-overlay">
    <vue-draggable-resizable
      :w="modalWidth"
      :h="modalHeight"
      :x="modalX"
      :y="modalY"
      :min-width="400"
      :min-height="300"
      :parent="false"
      :draggable="true"
      :resizable="true"
      :lock-aspect-ratio="false"
      class-name="formula-modal"
      class-name-dragging="formula-modal-dragging"
      class-name-resizing="formula-modal-resizing"
      @dragging="onDrag"
      @resizing="onResize"
    >
      <!-- Header with drag handle and controls -->
      <div class="formula-modal-header">
        <div class="formula-modal-title">
          <svg class="drag-icon" width="16" height="16" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path fill="currentColor" d="M9 5a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM9 10a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM9 15a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM15 5a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM15 10a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM15 15a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
          </svg>
          <span>{{ title }}</span>
        </div>
        <button 
          class="formula-modal-close"
          @click="$emit('update:modelValue', false)"
          @mousedown.stop
        >
          <svg width="16" height="16" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path fill="currentColor" d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
          </svg>
        </button>
      </div>

      <!-- PDF Content -->
      <div class="formula-modal-content">
        <iframe 
          :src="pdfUrl" 
          class="formula-pdf-viewer"
          frameborder="0"
          allowfullscreen
        ></iframe>
      </div>
    </vue-draggable-resizable>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue';
import VueDraggableResizable from 'vue-draggable-resizable';

interface Props {
  modelValue: boolean;
  pdfUrl: string;
  title: string;
}

const props = defineProps<Props>();
const emit = defineEmits<{
  'update:modelValue': [value: boolean];
}>();

// Modal position and size state
const modalX = ref(100);
const modalY = ref(100);
const modalWidth = ref(800);
const modalHeight = ref(600);

// Performance optimization: throttle updates
let rafId: number | null = null;
let pendingUpdate: (() => void) | null = null;

function throttleUpdate(updateFn: () => void) {
  if (rafId !== null) {
    pendingUpdate = updateFn;
    return;
  }
  
  rafId = requestAnimationFrame(() => {
    updateFn();
    rafId = null;
    
    if (pendingUpdate) {
      const nextUpdate = pendingUpdate;
      pendingUpdate = null;
      throttleUpdate(nextUpdate);
    }
  });
}

// Initialize position on mount
onMounted(() => {
  // Center the modal on screen
  const screenWidth = window.innerWidth;
  const screenHeight = window.innerHeight;
  
  modalX.value = Math.max(50, (screenWidth - modalWidth.value) / 2);
  modalY.value = Math.max(50, (screenHeight - modalHeight.value) / 2);
});

// Event handlers for the draggable-resizable component with throttling
function onDrag(x: number, y: number) {
  throttleUpdate(() => {
    modalX.value = x;
    modalY.value = y;
  });
}

function onResize(x: number, y: number, width: number, height: number) {
  throttleUpdate(() => {
    modalX.value = x;
    modalY.value = y;
    modalWidth.value = width;
    modalHeight.value = height;
  });
}

// Handle escape key
function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.modelValue) {
    emit('update:modelValue', false);
  }
}

onMounted(() => {
  document.addEventListener('keydown', handleKeydown);
});

onBeforeUnmount(() => {
  document.removeEventListener('keydown', handleKeydown);
  
  // Clean up any pending RAF
  if (rafId !== null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
  pendingUpdate = null;
});
</script>

<style scoped>
.formula-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: transparent;
  z-index: 9999;
  pointer-events: none;
}

/* Override vue-draggable-resizable default styles */
:deep(.formula-modal) {
  background: white;
  border-radius: 12px;
  box-shadow: 
    0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04),
    0 0 0 1px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  pointer-events: auto;
  border: none !important;
  /* Performance optimizations */
  will-change: transform, width, height;
  transform: translateZ(0); /* Force hardware acceleration */
  backface-visibility: hidden;
}

/* Performance optimization during resize/drag */
:deep(.formula-modal-resizing),
:deep(.formula-modal-dragging) {
  /* Disable expensive effects during interaction */
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1) !important;
}

:deep(.formula-modal-resizing) .formula-pdf-viewer,
:deep(.formula-modal-dragging) .formula-pdf-viewer {
  /* Improve iframe performance during resize */
  pointer-events: none;
  transform: translateZ(0);
}

.formula-modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  cursor: move;
  user-select: none;
  background: rgba(249, 250, 251, 1);
  border-radius: 12px 12px 0 0;
  flex-shrink: 0;
}

.formula-modal-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  color: rgb(17, 24, 39);
  font-size: 16px;
}

.drag-icon {
  color: rgb(107, 114, 128);
}

.formula-modal-close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  background: none;
  border-radius: 6px;
  cursor: pointer;
  color: rgb(107, 114, 128);
  transition: all 0.2s ease;
}

.formula-modal-close:hover {
  background: rgba(0, 0, 0, 0.05);
  color: rgb(17, 24, 39);
}

.formula-modal-content {
  flex: 1;
  padding: 0;
  overflow: hidden;
  position: relative;
}

.formula-pdf-viewer {
  width: 100%;
  height: 100%;
  border: none;
  border-radius: 0 0 12px 12px;
}

/* Style the vue-draggable-resizable handles */
:deep(.vdr-handle) {
  background: rgba(59, 130, 246, 0.3) !important;
  border: 1px solid rgba(59, 130, 246, 0.5) !important;
}

:deep(.vdr-handle:hover) {
  background: rgba(59, 130, 246, 0.5) !important;
  border: 1px solid rgba(59, 130, 246, 0.7) !important;
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  :deep(.formula-modal) {
    background: rgb(31, 41, 55);
    box-shadow: 
      0 20px 25px -5px rgba(0, 0, 0, 0.4),
      0 10px 10px -5px rgba(0, 0, 0, 0.2),
      0 0 0 1px rgba(255, 255, 255, 0.1);
  }
  
  .formula-modal-header {
    background: rgba(17, 24, 39, 1);
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }
  
  .formula-modal-title {
    color: rgb(243, 244, 246);
  }
  
  .formula-modal-close {
    color: rgb(156, 163, 175);
  }
  
  .formula-modal-close:hover {
    background: rgba(255, 255, 255, 0.1);
    color: rgb(243, 244, 246);
  }
}

/* Vuetify dark theme support */
.v-theme--dark :deep(.formula-modal) {
  background: rgb(var(--v-theme-surface));
  box-shadow: 
    0 20px 25px -5px rgba(0, 0, 0, 0.4),
    0 10px 10px -5px rgba(0, 0, 0, 0.2),
    0 0 0 1px rgba(255, 255, 255, 0.1);
}

.v-theme--dark .formula-modal-header {
  background: rgba(var(--v-theme-surface-variant));
  border-bottom: 1px solid rgba(var(--v-theme-outline), 0.3);
}

.v-theme--dark .formula-modal-title {
  color: rgb(var(--v-theme-on-surface));
}

.v-theme--dark .formula-modal-close {
  color: rgb(var(--v-theme-on-surface-variant));
}

.v-theme--dark .formula-modal-close:hover {
  background: rgba(var(--v-theme-on-surface), 0.1);
  color: rgb(var(--v-theme-on-surface));
}
</style>
