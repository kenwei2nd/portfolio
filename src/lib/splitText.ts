/**
 * Hand-rolled text splitter. Wraps each character (and optionally each line)
 * in nested spans to enable GSAP yPercent / opacity staggers without the
 * paid SplitText plugin.
 */

export type SplitOptions = {
  /** Wrap each character in .char-parent > .char-child. */
  chars?: boolean;
  /** Wrap each whitespace-separated word in a non-breaking span. */
  words?: boolean;
  /** Allow line breaks inside a word — chars wrap to fit their container. */
  wrap?: boolean;
};

export type SplitResult = {
  chars: HTMLElement[];
  words: HTMLElement[];
  revert: () => void;
};

const NBSP = ' ';

export function splitText(el: HTMLElement, opts: SplitOptions = { chars: true }): SplitResult {
  const original = el.innerHTML;
  const text = el.textContent ?? '';

  const chars: HTMLElement[] = [];
  const words: HTMLElement[] = [];

  el.innerHTML = '';

  const tokens = text.split(/(\s+)/);

  tokens.forEach((token) => {
    if (token.length === 0) return;

    if (/^\s+$/.test(token)) {
      el.appendChild(document.createTextNode(NBSP));
      return;
    }

    const wordEl = document.createElement('span');
    wordEl.className = 'word';
    if (!opts.wrap) {
      wordEl.style.display = 'inline-block';
      wordEl.style.whiteSpace = 'nowrap';
    }

    for (const ch of Array.from(token)) {
      if (opts.chars) {
        const parent = document.createElement('span');
        parent.className = 'char-parent';
        const child = document.createElement('span');
        child.className = 'char-child';
        child.textContent = ch;
        parent.appendChild(child);
        wordEl.appendChild(parent);
        chars.push(child);
      } else {
        wordEl.appendChild(document.createTextNode(ch));
      }
    }

    el.appendChild(wordEl);
    words.push(wordEl);
  });

  return {
    chars,
    words,
    revert: () => {
      el.innerHTML = original;
    },
  };
}
