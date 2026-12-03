import { useRef, useState } from 'react';
import type { DragEvent } from 'react';
import { imageService } from '../../services/image/ImageService';

export function useMediaFileDrop(
  enabled: boolean,
  onFiles: (files: File[]) => void | Promise<void>
) {
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const dragDepth = useRef(0);

  const acceptFileDrag = (event: DragEvent) => {
    if (!enabled || !event.dataTransfer.types.includes('Files')) return false;
    event.preventDefault();
    event.stopPropagation();
    event.dataTransfer.dropEffect = 'copy';
    return true;
  };

  return {
    isDraggingOver,
    dropHandlers: {
      onDragEnter(event: DragEvent) {
        if (!acceptFileDrag(event)) return;
        dragDepth.current++;
        setIsDraggingOver(true);
      },
      onDragLeave(event: DragEvent) {
        if (!enabled) return;
        dragDepth.current = Math.max(0, dragDepth.current - 1);
        if (!dragDepth.current) setIsDraggingOver(false);
        event.stopPropagation();
      },
      onDragOver(event: DragEvent) {
        if (acceptFileDrag(event)) setIsDraggingOver(true);
      },
      onDrop(event: DragEvent) {
        if (!acceptFileDrag(event)) return;
        dragDepth.current = 0;
        setIsDraggingOver(false);
        const files = imageService.getMediaFromDataTransfer(event.dataTransfer);
        if (files.length) void onFiles(files);
      },
    },
  };
}
