import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface MediaSlotProps {
  src?: string;
  alt: string;
  slotId: string;
  slotLabel: string;
  aspectClass?: string;
  monogram?: string;
  className?: string;
  showCaption?: boolean;
  priority?: boolean;
  objectPositionClass?: string;
}

export function MediaSlot({
  src,
  alt,
  slotId,
  slotLabel,
  aspectClass = 'aspect-[4/3]',
  monogram,
  className = '',
  showCaption = true,
  priority = false,
  objectPositionClass = 'object-center',
}: MediaSlotProps) {
  const [hasError, setHasError] = useState(false);
  const showFallback = !src || hasError;

  return (
    <figure className={`flex flex-col ${className}`}>
      <div
        className={`relative w-full overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 ${aspectClass}`}
      >
        {!showFallback ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover ${objectPositionClass} transition-transform duration-300 ease-out`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-slate-50 to-[#e8f4f6] px-6 text-center dark:from-slate-900 dark:via-[#101922] dark:to-[#0f262c]">
            {monogram ? (
              <span className="font-serif text-4xl font-medium tracking-tight text-[#0F5C66]/75 dark:text-[#4AB3BF]/80">
                {monogram}
              </span>
            ) : (
              <ImageIcon className="h-8 w-8 text-[#0F5C66]/55 dark:text-[#4AB3BF]/65" strokeWidth={1.5} />
            )}
            <span className="mt-3 font-mono text-[11px] tracking-wide text-slate-500 dark:text-slate-400">
              {slotId}
            </span>
            <span className="mt-1 max-w-[220px] text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Replaceable media slot
            </span>
          </div>
        )}
      </div>
      {showCaption && (
        <figcaption className="mt-2 flex items-center justify-between gap-2 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
          <span className="truncate">{slotLabel}</span>
          <span className="shrink-0 font-mono tabular-nums text-slate-400 dark:text-slate-500">
            {slotId}
          </span>
        </figcaption>
      )}
    </figure>
  );
}
