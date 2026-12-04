import unsupportedBrowserFeatures from 'stylelint-no-unsupported-browser-features';
import opticalOffsetBaseline from './scripts/lib/optical-offset-baseline.json' with { type: 'json' };
import opticalOffset from './scripts/lib/stylelint-optical-offset.mjs';
import scrollbarGutter from './scripts/lib/stylelint-scrollbar-gutter.mjs';
import keyframes from './scripts/lib/stylelint-keyframes.mjs';

export default {
  plugins: [
    unsupportedBrowserFeatures,
    opticalOffset,
    scrollbarGutter,
    keyframes,
  ],
  overrides: [
    {
      files: ['src/**/*.css'],
      rules: { 'journalit/no-ad-hoc-optical-offset': null },
    },
  ],
  rules: {
    'journalit/scoped-unique-keyframes': true,
    'journalit/require-stable-scrollbar-gutter': true,
    'journalit/no-ad-hoc-optical-offset': [
      true,
      { existing: opticalOffsetBaseline },
    ],
    'plugin/no-unsupported-browser-features': [
      true,
      {
        
        browsers: ['Chrome 132'],
        ignorePartialSupport: false,
      },
    ],
  },
};
