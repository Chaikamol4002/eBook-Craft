const thaiRun = /\p{Script=Thai}+/gu;
const wordBoundary = '\u200B';

/** Insert discretionary breaks in Thai text nodes while preserving elements and attributes. */
export function addThaiWordBreaks(html: string): string {
  const segmenter = new Intl.Segmenter('th', { granularity: 'word' });
  const template = document.createElement('template');
  template.innerHTML = html;
  const walker = document.createTreeWalker(template.content, NodeFilter.SHOW_TEXT);

  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (node.parentElement?.closest('pre, code, script, style, textarea, svg, math')) continue;
    const text = node.nodeValue ?? '';
    node.nodeValue = text.replace(thaiRun, run => {
      let result = '';
      let previousWasWord = false;
      for (const { segment, isWordLike = false } of segmenter.segment(run)) {
        if (previousWasWord && isWordLike) result += wordBoundary;
        result += segment;
        previousWasWord = isWordLike;
      }
      return result;
    });
  }

  return template.innerHTML;
}
