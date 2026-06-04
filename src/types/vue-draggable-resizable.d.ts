declare module 'vue-draggable-resizable' {
  import { DefineComponent } from 'vue';
  
  interface VueDraggableResizableProps {
    w?: number;
    h?: number;
    x?: number;
    y?: number;
    minWidth?: number;
    minHeight?: number;
    maxWidth?: number;
    maxHeight?: number;
    parent?: boolean;
    draggable?: boolean;
    resizable?: boolean;
    lockAspectRatio?: boolean;
    className?: string;
    classNameDragging?: string;
    classNameResizing?: string;
    handles?: string[];
  }
  
  interface VueDraggableResizableEvents {
    dragging?: (x: number, y: number) => void;
    resizing?: (x: number, y: number, width: number, height: number) => void;
    dragstop?: (x: number, y: number) => void;
    resizestop?: (x: number, y: number, width: number, height: number) => void;
  }
  
  const VueDraggableResizable: DefineComponent<VueDraggableResizableProps, {}, {}, {}, {}, any, any, VueDraggableResizableEvents>;
  
  export default VueDraggableResizable;
}