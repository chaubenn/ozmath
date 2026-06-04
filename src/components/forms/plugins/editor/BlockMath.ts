import { Node, mergeAttributes } from '@tiptap/core';

export interface BlockMathOptions {
  HTMLAttributes: Record<string, any>;
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    blockMath: {
      insertBlockMath: (attrs?: { latex?: string }) => ReturnType;
    };
  }
}

const BlockMath = Node.create<BlockMathOptions>({
  name: 'blockMath',

  group: 'block',
  atom: true,
  selectable: true,
  draggable: false,

  addOptions() {
    return {
      HTMLAttributes: {},
    };
  },

  addAttributes() {
    return {
      latex: {
        default: '',
        parseHTML: element => (element as HTMLElement).getAttribute('data-latex') || '',
        renderHTML: attributes => ({ 'data-latex': attributes.latex || '' }),
      },
    };
  },

  parseHTML() {
    return [
      { tag: 'div[data-block-math]' },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    return ['div', mergeAttributes(this.options.HTMLAttributes, HTMLAttributes, { 'data-block-math': 'true' })];
  },

  addCommands() {
    return {
      insertBlockMath:
        (attrs?: { latex?: string }) => ({ chain }) => {
          const node = { type: this.name, attrs: { latex: attrs?.latex ?? '' } } as any;
          return chain().insertContent(node).run();
        },
    };
  },
});

export default BlockMath;


