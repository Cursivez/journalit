import stylelint from 'stylelint';

const ruleName = 'journalit/scoped-unique-keyframes';
const messages = stylelint.utils.ruleMessages(ruleName, {
  unscoped: (name) =>
    `Use a journalit-prefixed keyframe name instead of ${name}`,
  duplicate: (name) => `Keyframe ${name} is already defined in this stylesheet`,
});

const rule = (enabled) => (root, result) => {
  if (!stylelint.utils.validateOptions(result, ruleName, { actual: enabled })) {
    return;
  }
  const names = new Set();
  root.walkAtRules(/^(?:-webkit-)?keyframes$/i, (node) => {
    const name = node.params.trim();
    const message = !/^journalit-[a-zA-Z0-9_-]+$/.test(name)
      ? messages.unscoped(name)
      : names.has(name)
        ? messages.duplicate(name)
        : null;
    if (message) {
      stylelint.utils.report({ result, ruleName, node, message });
    }
    names.add(name);
  });
};

export default stylelint.createPlugin(ruleName, rule);
