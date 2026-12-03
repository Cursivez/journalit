const HOOK_KEY = '__REACT_DEVTOOLS_GLOBAL_HOOK__';

const hookDescriptorBefore = Object.getOwnPropertyDescriptor(window, HOOK_KEY);
const hasOwnPropertyDescriptorBefore = Object.getOwnPropertyDescriptor(
  window,
  'hasOwnProperty'
);

function restoreOwnProperty(
  key: PropertyKey,
  descriptor: PropertyDescriptor | undefined
): void {
  if (descriptor) Object.defineProperty(window, key, descriptor);
  else Reflect.deleteProperty(window, key);
}

export function releaseDevReactDevtoolsHook(): void {
  restoreOwnProperty(HOOK_KEY, hookDescriptorBefore);
  restoreOwnProperty('hasOwnProperty', hasOwnPropertyDescriptorBefore);
}
