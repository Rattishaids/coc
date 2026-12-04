import * as React from 'react';
import { CloudUpload, Info, RefreshCw, Sparkles, Trash2 } from 'lucide-react';
import type { UploadedBaseImage } from '@/features/battle/types/battle';
import { cn } from '@/utils/cn';

export interface EnemyBaseUploadProps {
  uploadedBase: UploadedBaseImage | null;
  uploadError: string | null;
  onFileSelected: (file: File) => Promise<boolean>;
  onRemove: () => void;
  onLoadDemo: () => void;
}

export function EnemyBaseUpload({
  uploadedBase,
  uploadError,
  onFileSelected,
  onRemove,
  onLoadDemo,
}: EnemyBaseUploadProps) {
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = React.useState(false);
  const [infoOpen, setInfoOpen] = React.useState(false);

  const triggerFilePicker = () => {
    inputRef.current?.click();
  };

  const handleInputChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      await onFileSelected(file);
    }
    e.target.value = '';
  };

  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      await onFileSelected(file);
    }
  };

  return (
    <section aria-label="Enemy Base Screenshot" className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#D93DF2] to-[#9822B8] text-xs font-extrabold text-[#F8F1FF] shadow-[0_0_10px_rgba(216,61,242,0.5)]">
            1
          </span>
          <h2 className="text-sm font-bold text-[#F8F1FF] tracking-tight">
            Enemy Base Screenshot
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setInfoOpen((o) => !o)}
          aria-label="Screenshot upload requirements"
          aria-expanded={infoOpen}
          className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#F8F1FF]/15 bg-[#1B092B]/80 text-[#D3C0E6] hover:border-[#FFC247]/50 hover:text-[#FFC247] cursor-pointer"
        >
          <Info className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {infoOpen ? (
        <p className="rounded-xl border border-[#FFC247]/30 bg-[#1B092B]/90 px-3 py-2 text-[11px] leading-relaxed text-[#D3C0E6]">
          Accepts PNG, JPG, or JPEG up to 10 MB. When no custom upload is chosen, a clearly marked sample demonstration base can be used for previewing mock analysis.
        </p>
      ) : null}

      {/* Hidden File Input */}
      <input
        ref={inputRef}
        type="file"
        accept=".png,.jpg,.jpeg,image/png,image/jpeg"
        aria-label="Upload Enemy Base Screenshot file"
        onChange={handleInputChange}
        className="sr-only"
      />

      {/* Image Preview Box */}
      {uploadedBase ? (
        <div className="group relative overflow-hidden rounded-xl border border-[#B832D4]/55 bg-[#190D29]">
          <img
            src={uploadedBase.dataUrl}
            alt={
              uploadedBase.source === 'demo'
                ? 'Demonstration enemy village base preview'
                : `Uploaded enemy base: ${uploadedBase.name}`
            }
            className="h-20 w-full object-cover"
          />

          {/* Clear Source Tag */}
          <span
            className={cn(
              'absolute bottom-1.5 left-1.5 rounded-md px-2 py-0.5 text-[10px] font-bold backdrop-blur-sm border',
              uploadedBase.source === 'demo'
                ? 'border-[#FFC247]/50 bg-[#190D29]/85 text-[#FFC247]'
                : 'border-[#49B77A]/60 bg-[#132C20]/85 text-[#7AE0A6]'
            )}
          >
            {uploadedBase.source === 'demo' ? 'Sample Demo Base' : uploadedBase.name}
          </span>

          {/* Replace & Remove Actions */}
          <div className="absolute right-1.5 top-1.5 flex items-center gap-1.5">
            <button
              type="button"
              onClick={triggerFilePicker}
              aria-label="Replace base image"
              title="Replace base image"
              className="inline-flex h-7 items-center gap-1 rounded-lg border border-[#F8F1FF]/25 bg-[#2A0E42]/90 px-2 text-[10px] font-bold text-[#F8F1FF] backdrop-blur-sm transition-colors hover:border-[#FFC247]/65 hover:text-[#FFC247] cursor-pointer"
            >
              <RefreshCw className="h-3 w-3" aria-hidden="true" />
              <span>Replace</span>
            </button>
            <button
              type="button"
              onClick={onRemove}
              aria-label="Remove base image"
              title="Remove base image"
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#F28C87]/50 bg-[#E45C55] text-[#F8F1FF] shadow-md transition-colors hover:bg-[#d14740] cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}

      {/* Drag & Drop / Upload Dropzone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={cn(
          'rounded-xl border border-dashed transition-colors',
          isDragging
            ? 'border-[#FFC247] bg-[#481B59]/60'
            : 'border-[#B832D4]/45 bg-[#1E0A30]/75 hover:border-[#F06ACB]/75'
        )}
      >
        <button
          type="button"
          onClick={triggerFilePicker}
          className="flex w-full items-center justify-center gap-2.5 px-3 py-2 text-left cursor-pointer"
        >
          <CloudUpload
            className="h-5 w-5 shrink-0 text-[#D3C0E6]"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <span className="block text-xs font-bold text-[#F8F1FF] leading-tight">
              Upload Base Image
            </span>
            <span className="block text-[10.5px] font-medium text-[#B89FD4]">
              PNG, JPG (Max 10MB)
            </span>
          </div>
        </button>
      </div>

      {!uploadedBase ? (
        <button
          type="button"
          onClick={onLoadDemo}
          className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#FFC247]/35 bg-[#321344]/85 px-2.5 py-1.5 text-[11px] font-semibold text-[#FFC247] transition-colors hover:border-[#FFC247]/65 hover:bg-[#481B59] cursor-pointer"
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Load Sample Demo Base</span>
        </button>
      ) : null}

      {uploadError ? (
        <p
          role="alert"
          className="rounded-lg border border-[#E45C55]/50 bg-[#E45C55]/15 px-2.5 py-1.5 text-[11px] font-medium text-[#F69893]"
        >
          {uploadError}
        </p>
      ) : null}
    </section>
  );
}
