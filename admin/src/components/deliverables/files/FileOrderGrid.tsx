import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { FileX, Maximize2, Pause, Play, X } from 'lucide-react';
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

interface TilePreviewProps {
  item: OrderFile;
  /** A video plays inside its tile while this is true. */
  playing: boolean;
  failed: boolean;
  onFailed: () => void;
  onEnded: () => void;
}

/**
 * The small picture of a tile. Local files get a ~320 px copy (lib/fileThumb), released with the tile.
 * A video plays in place while `playing`: a stored one in its own <video>, a local one in a <video>
 * whose blob URL exists only while it plays (so at most one video sits in memory).
 */
const TilePreview = ({ item, playing, failed, onFailed, onEnded }: TilePreviewProps) => {
  const [localThumb, setLocalThumb] = useState<string | null>(null);
  const storedVideo = useRef<HTMLVideoElement>(null);
  const localVideo = useRef<HTMLVideoElement>(null);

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
      else onFailed();
    });
    return () => {
      cancelled = true;
      if (made) URL.revokeObjectURL(made);
    };
    // onFailed is a fresh function each render; the thumb depends only on the file.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.file, item.kind]);

  // Stored video: play / pause the tile's own element, with sound while it plays.
  useEffect(() => {
    const video = storedVideo.current;
    if (!video) return;
    if (playing) {
      video.muted = false;
      void video.play().catch(() => onEnded());
    } else {
      video.pause();
      video.muted = true;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing]);

  // Local video: a blob URL only while it plays, released as soon as it stops.
  useEffect(() => {
    const video = localVideo.current;
    const file = item.file;
    if (!playing || !video || !file) return undefined;
    const url = URL.createObjectURL(file);
    video.src = url;
    void video.play().catch(() => onEnded());
    return () => {
      video.pause();
      video.removeAttribute('src');
      video.load();
      URL.revokeObjectURL(url);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, item.file]);

  const fallback = (
    <div className="flex h-full w-full flex-col items-center justify-center gap-1 p-2 text-center">
      <FileX className="h-6 w-6 text-muted" aria-hidden="true" />
      <span className="line-clamp-3 break-all text-[11px] text-muted">{item.name}</span>
    </div>
  );

  if (failed || item.kind === 'other') return fallback;
  if (item.file && item.kind === 'video' && playing) {
    return (
      <video
        ref={localVideo}
        playsInline
        onEnded={onEnded}
        onError={onEnded}
        className="pointer-events-none h-full w-full bg-black object-cover"
      />
    );
  }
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
        onError={onFailed}
        className="h-full w-full object-cover"
      />
    );
  }
  if (item.kind === 'video' && item.videoUrl) {
    // Only the metadata and the first frame load (#t) until ▶ is pressed.
    return (
      <video
        ref={storedVideo}
        src={`${item.videoUrl}#t=0.5`}
        preload="metadata"
        muted
        playsInline
        onEnded={(event) => {
          event.currentTarget.currentTime = 0.5;
          onEnded();
        }}
        onError={onFailed}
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

/** A round button on a tile: 40 px on phones (finger-sized), 28 px from `sm` up. */
const tileButton = (position: string) =>
  `absolute ${position} flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:h-7 sm:w-7`;

/**
 * A carousel's files as pictures in a grid, dragged into the order the client gets them
 * (1 = first slide). Mouse: drag; touch: press and hold; keyboard: Space, arrows, Space.
 */
export const FileOrderGrid = ({ items, onReorder, disabled = false }: FileOrderGridProps) => {
  // The file shown at full size; a local one gets a blob URL only while it is open.
  const [viewing, setViewing] = useState<{ item: OrderFile; localUrl: string | null } | null>(null);
  const openUrl = useRef<string | null>(null);
  const open = (item: OrderFile) => {
    setPlayingId(null);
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
  // The one video playing in its tile (starting another stops it), and the files that cannot be shown.
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [failedIds, setFailedIds] = useState<ReadonlySet<string>>(() => new Set());
  const markFailed = (id: string) =>
    setFailedIds((current) => (current.has(id) ? current : new Set(current).add(id)));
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
            <TilePreview
              item={item}
              playing={playingId === item.id}
              failed={failedIds.has(item.id)}
              onFailed={() => markFailed(item.id)}
              onEnded={() => setPlayingId((current) => (current === item.id ? null : current))}
            />
            <span className="absolute left-1.5 top-1.5 flex h-6 min-w-6 items-center justify-center rounded-full bg-black/60 px-1.5 text-xs font-semibold text-white">
              {index + 1}
            </span>
            {item.kind === 'video' && !failedIds.has(item.id) && (
              <button
                type="button"
                onClick={() => setPlayingId((current) => (current === item.id ? null : item.id))}
                // Keys on this button must not lift the tile (the grid listens for Space on the tile).
                onKeyDown={(event) => event.stopPropagation()}
                aria-label={playingId === item.id ? `${index + 1}-ci videonu dayandır` : `${index + 1}-ci videonu oynat`}
                aria-pressed={playingId === item.id}
                className={tileButton('bottom-1.5 right-1.5')}
              >
                {playingId === item.id ? (
                  <Pause className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                ) : (
                  <Play className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                )}
              </button>
            )}
            {index === 0 && items.length > 1 && (
              <span className="absolute bottom-1.5 left-1.5 rounded-full bg-accent px-2 py-0.5 text-[11px] font-semibold text-white shadow">
                1-ci
              </span>
            )}
            {item.kind !== 'other' && !failedIds.has(item.id) && (
              <button
                type="button"
                onClick={() => open(item)}
                // Keys on this button must not lift the tile (the grid listens for Space on the tile).
                onKeyDown={(event) => event.stopPropagation()}
                aria-label={`${index + 1}-ci faylı böyük göstər`}
                className={tileButton('right-1.5 top-1.5')}
              >
                <Maximize2 className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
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
