import stylelint from 'stylelint';
import { isScrollbarGutterOptOut } from './scrollbar-gutter-comments.mjs';

const ruleName = 'journalit/require-stable-scrollbar-gutter';
const messages = stylelint.utils.ruleMessages(ruleName, {
  expected: (selector) =>
    `${selector}: add scrollbar-gutter: stable to the vertical scroll rule, or document why it needs /* scrollbar-gutter-opt-out: reason */ immediately before its overflow declaration`,
});

const scrollable = /^(?:auto|scroll|overlay)$/i;
const dynamic = /\bvar\(/i;
const stable = /^stable(?:\s+both-edges)?$/i;
const blocked = /^(?:hidden|clip)$/i;

function scrollDeclarations(rule) {
  const declarations = new Map();
  function set(property, value, node) {
    if (!declarations.get(property)?.node.important || node.important) {
      declarations.set(property, { value, node });
    }
  }
  rule.each((node) => {
    if (node.type !== 'decl') return;
    const prop = node.prop.toLowerCase();
    const value = node.value.trim();
    if (prop === 'overflow') {
      if (dynamic.test(value)) {
        set('overflow-x', value, node);
        set('overflow-y', value, node);
      } else {
        const [x, y = x] = value.split(/\s+/);
        set('overflow-x', x, node);
        set('overflow-y', y, node);
      }
    } else if (prop === 'overflow-inline') {
      set('overflow-x', value, node);
    } else if (prop === 'overflow-block') {
      set('overflow-y', value, node);
    } else if (
      ['overflow-x', 'overflow-y', 'scrollbar-gutter'].includes(prop)
    ) {
      set(prop, value, node);
    }
  });
  return declarations;
}

const canScroll = (value) => scrollable.test(value) || dynamic.test(value);

const rule = (enabled) => (root, result) => {
  if (!stylelint.utils.validateOptions(result, ruleName, { actual: enabled })) {
    return;
  }
  root.walkRules((rule) => {
    const declarations = scrollDeclarations(rule);
    const x = declarations.get('overflow-x');
    const y = declarations.get('overflow-y');
    const gutter = declarations.get('scrollbar-gutter');
    const scroll =
      y && canScroll(y.value)
        ? y
        : x &&
            (canScroll(x.value) || x.value.toLowerCase() === 'hidden') &&
            !blocked.test(y?.value ?? '')
          ? x
          : undefined;
    if (!scroll || stable.test(gutter?.value ?? '')) return;
    const optOut = scroll.node.prev();
    if (optOut?.type === 'comment' && isScrollbarGutterOptOut(optOut.text)) {
      return;
    }
    stylelint.utils.report({
      result,
      ruleName,
      message: messages.expected(rule.selector),
      node: scroll.node,
    });
  });
};

export default stylelint.createPlugin(ruleName, rule);
