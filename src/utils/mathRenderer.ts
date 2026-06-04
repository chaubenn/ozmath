import katex from 'katex';

/**
 * Unified math rendering utility for consistent math display across the application
 * This ensures that math content renders exactly the same in the editor and submission history
 */

export interface MathRenderOptions {
  displayMode?: boolean;
  throwOnError?: boolean;
  strict?: 'warn' | 'ignore' | 'error';
}

/**
 * Renders LaTeX math content to HTML using KaTeX
 */
export function renderLatexToHtml(latex: string, options: MathRenderOptions = {}): string {
  const {
    displayMode = false,
    throwOnError = false,
    strict = 'ignore'
  } = options;

  try {
    // Normalize the LaTeX input
    let normalizedLatex = normalizeLatex(latex);
    
    // Determine if this should be display mode based on content
    const shouldUseDisplayMode = displayMode || isDisplayMath(normalizedLatex);
    
    
    return katex.renderToString(normalizedLatex, {
      displayMode: shouldUseDisplayMode,
      throwOnError,
      strict
    });
  } catch (error) {
    console.warn('LaTeX rendering error:', error, 'for:', latex);
    return `<span class="math-error" title="Math rendering error">${latex}</span>`;
  }
}

/**
 * Normalizes LaTeX content for consistent rendering
 */
function normalizeLatex(latex: string): string {
  if (!latex) return '';
  
  // Decode HTML entities
  let normalized = latex
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
  
  // Convert simple bracket vectors like [a b c] to proper matrix format
  // This ensures matrices display consistently as column vectors
  const bracketVector = /^\s*(?:\\left)?\[\s*([^\]]*?)\s*(?:\\right)?\]\s*$/s;
  if (!/\\begin\{.*?\}/.test(normalized) && bracketVector.test(normalized)) {
    const inner = (normalized.match(bracketVector)?.[1] || '')
      .replace(/\\\s/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    
    if (inner && !/[&]/.test(inner)) {
      const parts = inner.split(/\s+/).filter(p => p.trim());
      if (parts.length > 1) {
        // Convert to column vector (bmatrix) for consistent display
        // Use proper LaTeX matrix syntax: elements separated by \\
        const matrixRows = parts.join(' \\\\ ');
        normalized = `\\begin{bmatrix}${matrixRows}\\end{bmatrix}`;
      }
    }
  }
  
  // Handle row vectors like [a & b & c] - convert to row matrix
  const rowVector = /^\s*(?:\\left)?\[\s*([^[\]]*?&[^[\]]*?)\s*(?:\\right)?\]\s*$/s;
  if (!/\\begin\{.*?\}/.test(normalized) && rowVector.test(normalized)) {
    const inner = (normalized.match(rowVector)?.[1] || '').trim();
    if (inner) {
      // Convert to row matrix (bmatrix) for consistent display
      normalized = `\\begin{bmatrix}${inner}\\end{bmatrix}`;
    }
  }
  
  // Handle array environments - convert to bmatrix for consistent brackets
  if (normalized.includes('\\begin{array}')) {
    normalized = normalized.replace(/\\begin\{array\}\{[^}]*\}/g, '\\begin{bmatrix}');
    normalized = normalized.replace(/\\end\{array\}/g, '\\end{bmatrix}');
  }
  
  // Handle matrix normalization - ensure proper spacing
  normalized = normalized.replace(/\\begin\{([bp]matrix)\}([^\\]*?)\\end\{\1\}/g, (match, type, content) => {
    // Clean up matrix content spacing
    const cleanContent = content
      .replace(/\s*&\s*/g, '&')
      .replace(/\s*\\\\\s*/g, '\\\\');
    return `\\begin{${type}}${cleanContent}\\end{${type}}`;
  });
  
  return normalized;
}

/**
 * Determines if LaTeX content should be rendered in display mode
 */
function isDisplayMath(latex: string): boolean {
  // All matrices should be display mode to ensure brackets show properly
  if (/\\begin\{(matrix|pmatrix|bmatrix|vmatrix|Vmatrix|array|cases|aligned|alignedat)\}/.test(latex)) {
    return true;
  }
  
  // Check for fractions with complex content
  if (/\\frac\{[^}]*\\[^}]*\}/.test(latex)) {
    return true;
  }
  
  // Check for integrals, sums, products - these should be display mode
  if (/\\(int|sum|prod|oint|iint|iiint)/.test(latex)) {
    return true;
  }
  
  // Multi-line expressions should be display mode
  if (latex.includes('\\\\') && !latex.includes('begin{')) {
    return true;
  }
  
  return false;
}

/**
 * Processes TipTap HTML content to render embedded math
 * This function handles the specific format that TipTap uses for math nodes
 */
export function renderTipTapMathContent(html: string): string {
  if (!html) return '';
  
  // Create a temporary container to safely parse HTML
  const container = document.createElement('div');
  container.innerHTML = html;
  
  // Find all math nodes with data-latex or data-inline-math attributes
  const mathNodes = container.querySelectorAll('[data-inline-math], [data-latex]');
  
  mathNodes.forEach((node) => {
    try {
      const el = node as HTMLElement;
      const latexContent = el.getAttribute('data-latex') || '';
      
      if (latexContent) {
        // Render the LaTeX content
        const renderedMath = renderLatexToHtml(latexContent);
        
        // Replace the node with the rendered content
        el.outerHTML = renderedMath;
      }
    } catch (error) {
      console.warn('Error processing math node:', error);
    }
  });
  
  // Clean up the HTML for display
  let processed = container.innerHTML;
  
  // Clean up paragraph spacing for better display
  processed = processed
    .replace(/<\/p>\s*<p>/gi, '<br><br>')
    .replace(/<p[^>]*>/gi, '')
    .replace(/<\/p>/gi, '');
  
  return processed;
}

/**
 * Processes math content in DOM elements (for dynamic content)
 * This function is used for content that's already in the DOM
 */
export function processMathInDOM(containers: HTMLElement[] | NodeListOf<HTMLElement>): void {
  const containerArray = Array.from(containers);
  
  containerArray.forEach(container => {
    // Find all math nodes
    const mathNodes = container.querySelectorAll('[data-inline-math], [data-latex]');
    
    mathNodes.forEach((node) => {
      try {
        const el = node as HTMLElement;
        const latexContent = el.getAttribute('data-latex') || '';
        
        if (latexContent) {
          // Render the LaTeX content
          const renderedMath = renderLatexToHtml(latexContent);
          
          // Replace the node with the rendered content
          el.outerHTML = renderedMath;
        }
      } catch (error) {
        console.warn('Error processing math node in DOM:', error);
      }
    });
  });
}

/**
 * Debounced version of DOM processing for performance
 */
export function debouncedProcessMathInDOM(containers: HTMLElement[] | NodeListOf<HTMLElement>, delay = 100): void {
  // Clear any existing timeout
  if ((window as any).__mathProcessTimeout) {
    clearTimeout((window as any).__mathProcessTimeout);
  }
  
  // Set new timeout
  (window as any).__mathProcessTimeout = setTimeout(() => {
    processMathInDOM(containers);
  }, delay);
}

/**
 * Initialize math rendering for the entire application
 * This should be called once when the app starts
 */
export function initializeMathRendering(): void {
  // Add global CSS for math rendering
  if (typeof document !== 'undefined') {
    const styleId = 'oz-math-renderer-styles';
    if (!document.getElementById(styleId)) {
      const style = document.createElement('style');
      style.id = styleId;
      style.textContent = `
        .katex {
          font-size: 1.1em !important;
        }
        .katex-display {
          margin: 0.75em 0 !important;
          text-align: center !important;
        }
        .katex .mord + .mord {
          margin-left: 0 !important;
        }
        .katex .base {
          display: inline-block !important;
        }
        /* Ensure matrix brackets are visible */
        .katex .delimsizing,
        .katex .delim-size1,
        .katex .delim-size2,
        .katex .delim-size3,
        .katex .delim-size4 {
          display: inline-block !important;
        }
        .katex .arraycolsep {
          width: 0.5em !important;
        }
        .katex .mtable {
          display: inline-table !important;
        }
        .katex .col-align-c {
          text-align: center !important;
        }
        /* Specific styling for math content containers */
        .math-content .katex-display {
          text-align: center !important;
          margin: 1em 0 !important;
        }
        .math-content .katex .delimsizing {
          display: inline-block !important;
          position: relative !important;
        }
        .math-content .katex .sizing {
          display: inline-block !important;
        }
        .math-error {
          color: #d32f2f !important;
          background: rgba(211, 47, 47, 0.1) !important;
          padding: 2px 4px !important;
          border-radius: 3px !important;
          font-family: monospace !important;
          font-size: 0.9em !important;
        }
      `;
      document.head.appendChild(style);
    }
  }
}
