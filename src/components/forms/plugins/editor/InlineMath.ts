import { Node, mergeAttributes } from '@tiptap/core';

export interface InlineMathOptions {
  HTMLAttributes: Record<string, any>;
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    inlineMath: {
      insertInlineMath: (attrs?: { latex?: string }) => ReturnType;
    };
  }
}

const InlineMath = Node.create<InlineMathOptions>({
  name: 'inlineMath',

  inline: true,
  group: 'inline',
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
      autoFocus: {
        default: false,
        parseHTML: element => ((element as HTMLElement).getAttribute('data-autofocus') === 'true'),
        renderHTML: attributes => (attributes.autoFocus ? { 'data-autofocus': 'true' } : {}),
      },
    };
  },

  parseHTML() {
    return [
      { tag: 'span[data-inline-math]' },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    return ['span', mergeAttributes(this.options.HTMLAttributes, HTMLAttributes, { 'data-inline-math': 'true' })];
  },

  addCommands() {
    return {
      insertInlineMath:
        (attrs?: { latex?: string }) => ({ chain }) => {
          const node = { type: this.name, attrs: { latex: attrs?.latex ?? '' } } as any;
          return chain().insertContent(node).run();
        },
    };
  },
});

export default InlineMath;


