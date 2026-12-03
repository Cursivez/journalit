const optOut = /^scrollbar-gutter-opt-out:\s+[^\s;{}][^;{}]*$/;

export const isScrollbarGutterOptOut = (text) => optOut.test(text.trim());

export function stripCssComments(css) {
  return css.replace(/\/\*([\s\S]*?)\*\//g, (comment, text) =>
    isScrollbarGutterOptOut(text) ? comment : ''
  );
}
