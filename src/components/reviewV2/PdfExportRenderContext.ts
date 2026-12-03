import { createContext, useContext } from 'react';

export const PdfExportRenderContext = createContext(false);

export function usePdfExportRender(): boolean {
  return useContext(PdfExportRenderContext);
}
