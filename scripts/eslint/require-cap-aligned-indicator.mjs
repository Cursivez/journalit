import path from 'node:path';
import baseline from '../lib/cap-aligned-indicator-baseline.json' with { type: 'json' };

const repoRoot = path.resolve(import.meta.dirname, '../..');
const capLabelClass = 'journalit-cap-label';
const dotClass = /(?:^|[-_])dot$/;
const iconClass = /(?:^|[-_])(?:icon|chevron|dot|indicator|check)(?:[-_]|$)/;
const labelElements = new Set(['span', 'div', 'strong', 'label', 'p']);
const labelExpressions = new Set([
  'Identifier',
  'MemberExpression',
  'CallExpression',
  'TemplateLiteral',
]);

function classNameExpression(element) {
  const value = element.openingElement.attributes.find(
    (attribute) =>
      attribute.type === 'JSXAttribute' && attribute.name.name === 'className'
  )?.value;
  return value?.type === 'JSXExpressionContainer' ? value.expression : value;
}

function staticClasses(expression) {
  if (!expression) return [];
  if (expression.type === 'Literal' && typeof expression.value === 'string') {
    return expression.value.split(/\s+/).filter(Boolean);
  }
  if (expression.type === 'ConditionalExpression') {
    return [
      ...staticClasses(expression.consequent),
      ...staticClasses(expression.alternate),
    ];
  }
  if (expression.type !== 'TemplateLiteral') return [];
  return expression.quasis.flatMap(({ value }, index, quasis) => {
    const text = value.cooked;
    if (!text) return [];
    const tokens = text.split(/\s+/);
    if (index > 0) tokens.shift();
    if (index < quasis.length - 1) tokens.pop();
    return tokens.filter(Boolean);
  });
}

const classesOf = (element) => staticClasses(classNameExpression(element));

function isContent(node) {
  if (node.type === 'JSXText') return node.value.trim() !== '';
  return (
    node.type !== 'JSXExpressionContainer' ||
    node.expression.type !== 'JSXEmptyExpression'
  );
}

function isTextExpression(node) {
  if (node?.type !== 'JSXExpressionContainer') return false;
  const { expression } = node;
  if (expression.type === 'Literal') {
    return (
      typeof expression.value === 'string' ||
      typeof expression.value === 'number'
    );
  }
  return labelExpressions.has(expression.type);
}

const isBareText = (node) =>
  (node?.type === 'JSXText' && isContent(node)) || isTextExpression(node);

function isLabelElement(node) {
  return (
    node?.type === 'JSXElement' &&
    node.openingElement.name.type === 'JSXIdentifier' &&
    labelElements.has(node.openingElement.name.name) &&
    node.children.some((child) => isBareText(child) || isLabelElement(child))
  );
}

function renderedBranches(node) {
  if (node?.type === 'JSXExpressionContainer') {
    return renderedBranches(node.expression);
  }
  if (node?.type === 'LogicalExpression') return renderedBranches(node.right);
  if (node?.type === 'ConditionalExpression') {
    return [
      ...renderedBranches(node.consequent),
      ...renderedBranches(node.alternate),
    ];
  }
  return node?.type === 'JSXElement' ? [node] : [];
}

function hasCapLabel(node) {
  if (node.type !== 'JSXElement') return false;
  if (classesOf(node).includes(capLabelClass)) return true;
  return node.children.some(
    (child) => isLabelElement(child) && hasCapLabel(child)
  );
}

function signature(node) {
  const { name } = node.openingElement;
  const classes = classesOf(node).filter(
    (className) => dotClass.test(className) || iconClass.test(className)
  );
  return `${name.name}.${classes.join('.')}`;
}

function isIndicator(node) {
  const { name, selfClosing } = node.openingElement;
  if (!selfClosing || name.type !== 'JSXIdentifier') return false;
  const classes = classesOf(node);
  if (['span', 'div'].includes(name.name)) {
    return classes.some((className) => dotClass.test(className));
  }
  return (
    /^[A-Z]/.test(name.name) &&
    classes.some((className) => iconClass.test(className))
  );
}

export const requireCapAlignedIndicatorRule = {
  meta: {
    type: 'problem',
    schema: [],
    messages: {
      bareText:
        'Wrap the text beside this indicator in an element with journalit-cap-label so the indicator centres on its capitals.',
      stale:
        'Remove the {{count}} unused baseline entr(ies) for {{signature}} in scripts/lib/cap-aligned-indicator-baseline.json.',
      missingLabel:
        'Add journalit-cap-label to the label beside this indicator, centre the indicator in the row (journalit-cap-slot in top-aligned rows), and remove any hand-tuned offset.',
    },
  },
  create(context) {
    const file = path
      .relative(repoRoot, context.filename ?? context.getFilename())
      .split(path.sep)
      .join('/');
    const allowed = new Map(
      (baseline[file] ?? []).map(([key, count]) => [key, count])
    );
    const report = (node, messageId) => {
      const key = signature(node);
      const remaining = allowed.get(key) ?? 0;
      if (remaining > 0) {
        allowed.set(key, remaining - 1);
        return;
      }
      context.report({ node: node.openingElement, messageId });
    };
    return {
      JSXElement(node) {
        if (!isIndicator(node)) return;
        const siblings = node.parent.children;
        if (!Array.isArray(siblings)) return;
        const index = siblings.indexOf(node);
        if (index < 0) return;
        const neighbours = [
          siblings.slice(index + 1).find(isContent),
          siblings.slice(0, index).findLast(isContent),
        ];
        for (const neighbour of neighbours) {
          if (isBareText(neighbour)) {
            report(node, 'bareText');
            return;
          }
          const labels = isLabelElement(neighbour)
            ? [neighbour]
            : renderedBranches(neighbour).filter(isLabelElement);
          if (labels.some((label) => !hasCapLabel(label))) {
            report(node, 'missingLabel');
            return;
          }
        }
      },
      'Program:exit'(program) {
        for (const [key, count] of allowed) {
          if (count > 0) {
            context.report({
              node: program,
              messageId: 'stale',
              data: { signature: key, count: String(count) },
            });
          }
        }
      },
    };
  },
};
