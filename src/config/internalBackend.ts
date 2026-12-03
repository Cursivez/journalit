export interface InternalBackend {
  apiHostname: string;
  webOrigin: string;
}

export function internalBackend(): InternalBackend | null {
  return typeof __JOURNALIT_INTERNAL_BACKEND__ === 'undefined'
    ? null
    : __JOURNALIT_INTERNAL_BACKEND__;
}
