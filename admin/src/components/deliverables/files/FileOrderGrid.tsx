import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { FileX, Maximize2, Play, X } from 'lucide-react';
import { SortableGrid } from '../highlights/SortableGrid';
import { makeLocalThumb } from '../../../lib/fileThumb';

export type OrderFileKind = 'image' | 'video' | 'other';

/** One file of a carousel: picked on this computer (`file`) or already stored (`imageUrl` / `videoUrl`). */
export interface OrderFile {
  id: string;
  name: string;
  kind: OrderFileKind;
  file?: File;
  /** Stored image: its web copy (WebP), never the original. */
  imageUrl?: string;
  /** Stored video: its 720p preview when there is one. */
  videoUrl?: string;
}

interface FileOrderGridProps {
  items: OrderFile[];
  onReorder: (ids: string[]) => void;
  disabled?: boolean;
}

/** The small picture of a tile. Local files get a ~320 px copy (lib/fileThumb), released with the tile. */
const TilePreview = ({ item }: { item: OrderFile }) => {
  const [localThumb, setLocalThumb] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const file = item.file;
    if (!file || item.kind === 'other') return undefined;
    let cancelled = false;
    let made: string | null = null;
    void makeLocalThumb(file, item.kind).then((url) => {
      if (cancelled) {
        if (url) URL.revokeObjectURL(url);
        return;
      }
      made = url;
      if (url) setLocalThumb(url);
      else setFailed(true);
    });
    return () => {
      cancelled = true;
      if (made) URL.revokeObjectURL(made);
    };
  }, [item.file, item.kind]);

  const fallback = (
    <div className="flex h-full w-full flex-col items-center justify-center gap-1 p-2 text-center">
      <FileX className="h-6 w-6 text-muted" aria-hidden="true" />
      <span className="line-clamp-3 break-all text-[11px] text-muted">{item.name}</span>
    </div>
  );

  if (failed || item.kind === 'other') return fallback;
  if (item.file) {
    return localThumb ? (
      <img src={localThumb} alt="" draggable={false} className="h-full w-full object-cover" />
    ) : (
      <div className="h-full w-full animate-pulse bg-surface-hover" />
    );
  }
  if (item.kind === 'image' && item.imageUrl) {
    return (
      <img
        src={item.imageUrl}
        alt=""
        draggable={false}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover"
      />
    );
  }
  if (item.kind === 'video' && item.videoUrl) {
    // Only the metadata and the first frame load (#t), not the video.
    return (
      <video
        src={`${item.videoUrl}#t=0.5`}
        preload="metadata"
        muted
        playsInline
        onError={() => setFailed(true)}
        className="pointer-events-none h-full w-full bg-black object-cover"
      />
    );
  }
  return fallback;
};

/** One file at full size, above the form. Esc or a click outside closes it. */
const Lightbox = ({ item, localUrl, onClose }: { item: OrderFile; localUrl: string | null; onClose: () => void }) => {
  useEffect(() => {
    // Capture phase, so Esc closes only this view and not the form behind it.
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.stopPropagation();
      onClose();
    };
    document.addEventListener('keydown', onKey, true);
    return () => document.removeEventListener('keydown', onKey, true);
  }, [onClose]);

  const src = item.file ? localUrl : item.kind === 'video' ? item.videoUrl : item.imageUrl;

  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
      onMouseDown={(event) => {
        event.stopPropagation();
        onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={item.name}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
        aria-label="Bağla"
      >
        <X className="h-6 w-6" />
      </button>
      <div onMouseDown={(event) => event.stopPropagation()} className="max-h-full max-w-full">
        {!src ? null : item.kind === 'video' ? (
          <video src={src} controls autoPlay className="max-h-[85vh] max-w-[90vw] rounded-lg" />
        ) : (
          <img src={src} alt={item.name} className="max-h-[85vh] max-w-[90vw] rounded-lg object-contain" />
        )}
      </div>
    </div>,
    document.body,
  );
};

/**
 * A carousel's files as pictures in a grid, dragged into the order the client gets them
 * (1 = first slide). Mouse: drag; touch: press and hold; keyboard: Space, arrows, Space.
 */
export const FileOrderGrid = ({ items, onReorder, disabled = false }: FileOrderGridProps) => {
  // The file shown at full size; a local one gets a blob URL only while it is open.
  const [viewing, setViewing] = useState<{ item: OrderFile; localUrl: string | null } | null>(null);
  const openUrl = useRef<string | null>(null);
  const open = (item: OrderFile) => {
    const localUrl = item.file ? URL.createObjectURL(item.file) : null;
    openUrl.current = localUrl;
    setViewing({ item, localUrl });
  };
  const close = () => {
    if (openUrl.current) URL.revokeObjectURL(openUrl.current);
    openUrl.current = null;
    setViewing(null);
  };
  useEffect(
    () => () => {
      if (openUrl.current) URL.revokeObjectURL(openUrl.current);
    },
    [],
  );
  const kindLabel = (kind: OrderFileKind) => (kind === 'video' ? 'video' : kind === 'image' ? 'şəkil' : 'fayl');

  return (
    <>
      <SortableGrid
        items={items}
        getId={(item) => item.id}
        getLabel={(item, index) => `${index + 1}-ci ${kindLabel(item.kind)}: ${item.name}`}
        onReorder={onReorder}
        disabled={disabled || items.length < 2}
        className="grid grid-cols-3 gap-2 sm:grid-cols-4"
        renderItem={(item, index) => (
          <div
            className={`relative aspect-[3/4] overflow-hidden rounded-xl border border-edge bg-surface-alt shadow-sm ${
              disabled || items.length < 2 ? '' : 'cursor-grab active:cursor-grabbing'
            }`}
            title={item.name}
          >
            <TilePreview item={item} />
            <span className="absolute left-1.5 top-1.5 flex h-6 min-w-6 items-center justify-center rounded-full bg-black/60 px-1.5 text-xs font-semibold text-white">
              {index + 1}
            </span>
            {item.kind === 'video' && (
              <span className="pointer-events-none absolute bottom-1.5 right-1.5 rounded-full bg-black/60 p-1.5 text-white">
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            )}
            {index === 0 && items.length > 1 && (
              <span className="absolute bottom-1.5 left-1.5 rounded-full bg-accent px-2 py-0.5 text-[11px] font-semibold text-white shadow">
                1-ci
              </span>
            )}
            {item.kind !== 'other' && (
              <button
                type="button"
                onClick={() => open(item)}
                // Keys on this button must not lift the tile (the grid listens for Space on the tile).
                onKeyDown={(event) => event.stopPropagation()}
                aria-label={`${index + 1}-ci faylı böyük göstər`}
                className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        )}
      />
      {viewing && <Lightbox item={viewing.item} localUrl={viewing.localUrl} onClose={close} />}
    </>
  );
};

export default FileOrderGrid;
