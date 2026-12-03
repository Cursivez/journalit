import { createContext, useContext } from 'react';

export const ShareCardRenderContext = createContext(false);

export function useShareCardRender(): boolean {
  return useContext(ShareCardRenderContext);
}
