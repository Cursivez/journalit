import selectorParser from 'postcss-selector-parser';
import stylelint from 'stylelint';

const ruleName = 'journalit/no-ad-hoc-optical-offset';
const messages = stylelint.utils.ruleMessages(ruleName, {
  rejected: (selector, property, value) =>
    `${selector}: remove ${property}: ${value}. Centre the indicator in its row and put .journalit-cap-label on the label (.journalit-cap-slot around the indicator in top-aligned rows).`,
  stale: (selector, property, value) =>
    `Remove the unused optical-offset baseline entry for ${selector} (${property}: ${value})`,
});

const indicatorClass =
  /(?:^|[-_])(?:icon|chevron|dot|indicator|check)(?:[-_]|$)/i;
const length = String.raw`([+-]?(?:\d*\.\d+|\d+))(?:px|em|rem)`;
const literalOffset = new Map([
  ['margin-top', new RegExp(`^${length}$`, 'i')],
  ['margin-block-start', new RegExp(`^${length}$`, 'i')],
  ['top', new RegExp(`^${length}$`, 'i')],
  ['inset-block-start', new RegExp(`^${length}$`, 'i')],
  ['vertical-align', new RegExp(`^${length}$`, 'i')],
  ['transform', new RegExp(String.raw`^translateY\(\s*${length}\s*\)$`, 'i')],
  ['translate', new RegExp(String.raw`^0(?:px)?\s+${length}$`, 'i')],
]);

function targetsIndicator(selector) {
  const nodes = selector.nodes;
  const subject = nodes.slice(
    nodes.findLastIndex((node) => node.type === 'combinator') + 1
  );
  if (
    subject.some(
      (node) =>
        node.type === 'pseudo' && /^(?:::|:(?:before|after)$)/.test(node.value)
    )
  ) {
    return false;
  }
  return subject.some(
    (node) =>
      (node.type === 'class' && indicatorClass.test(node.value)) ||
      (node.type === 'tag' && node.value.toLowerCase() === 'svg') ||
      (node.type === 'pseudo' &&
        [':is', ':where'].includes(node.value.toLowerCase()) &&
        node.nodes.some(targetsIndicator))
  );
}

const roundRadius = /^(?:50%|9{3,}px)$/;
const smallLength = /^(?:\d*\.\d+|\d+)px$/;

const relativeOnly = new Set(['top', 'inset-block-start']);

function declarations(rule) {
  const values = new Map();
  rule.each((node) => {
    if (node.type === 'decl')
      values.set(node.prop.toLowerCase(), node.value.trim());
  });
  return values;
}

function isRawDot(rule) {
  if (rule.selector.includes('::')) return false;
  let round = false;
  let small = false;
  for (const [property, value] of declarations(rule)) {
    if (property === 'border-radius' && roundRadius.test(value)) round = true;
    if (
      ['width', 'height'].includes(property) &&
      smallLength.test(value) &&
      parseFloat(value) <= 16
    )
      small = true;
  }
  return round && small;
}

const parseSelector = (selector) =>
  selectorParser().astSync(selector, { lossless: false });
const key = (selector, property, value) =>
  JSON.stringify([selector, property, value]);

const rule =
  (enabled, { existing = [] } = {}) =>
  (root, result) => {
    if (
      !stylelint.utils.validateOptions(result, ruleName, {
        actual: enabled,
        possible: [true],
      })
    )
      return;

    const remaining = new Map();
    for (const entry of existing) {
      const [selector, property, value] = entry;
      const signature = key(
        parseSelector(selector).toString(),
        property,
        value
      );
      const allowed = remaining.get(signature);
      if (allowed) allowed.count++;
      else remaining.set(signature, { entry, count: 1 });
    }
    const selectors = new Map();

    root.walkDecls((declaration) => {
      const parent = declaration.parent;
      const property = declaration.prop.toLowerCase();
      const value = declaration.value.trim();
      const match = literalOffset.get(property)?.exec(value);
      if (parent.type !== 'rule' || !match || Number(match[1]) === 0) return;
      if (
        relativeOnly.has(property) &&
        declarations(parent).get('position') !== 'relative'
      )
        return;

      if (!selectors.has(parent)) {
        const parsed = parseSelector(parent.selector);
        selectors.set(
          parent,
          parsed.nodes.some(targetsIndicator) || isRawDot(parent)
            ? parsed.toString()
            : null
        );
      }
      const selector = selectors.get(parent);
      if (!selector) return;

      const signature = key(selector, property, value);
      const allowed = remaining.get(signature);
      if (allowed) {
        if (--allowed.count === 0) remaining.delete(signature);
        return;
      }

      stylelint.utils.report({
        ruleName,
        result,
        node: declaration,
        message: messages.rejected(parent.selector, property, value),
      });
    });

    for (const { entry, count } of remaining.values()) {
      for (let i = 0; i < count; i++) {
        stylelint.utils.report({
          ruleName,
          result,
          node: root,
          message: messages.stale(...entry),
        });
      }
    }
  };

rule.ruleName = ruleName;
rule.messages = messages;

export default stylelint.createPlugin(ruleName, rule);
