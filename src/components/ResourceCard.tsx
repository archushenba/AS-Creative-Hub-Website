import {
  Bookmark,
  CheckCircle2,
  Download,
  Eye,
  FileArchive,
  FileCode2,
  FileImage,
  FileText,
  GraduationCap,
  Lock,
  PlayCircle,
  Sparkles,
  Star,
} from 'lucide-react';
import { ResourceFileFormat, ResourceItemRecord } from '../utils/resourcesData';

interface ResourceCardProps {
  item: ResourceItemRecord;
  authorized: boolean;
  bookmarked: boolean;
  completed?: boolean;
  busy?: boolean;
  onPreview: (item: ResourceItemRecord) => void;
  onDownload: (item: ResourceItemRecord) => void;
  onToggleBookmark: (item: ResourceItemRecord) => void;
  onToggleComplete?: (item: ResourceItemRecord) => void;
}

function getFormatMeta(format: ResourceFileFormat) {
  switch (format) {
    case 'VIDEO':
      return { Icon: PlayCircle, color: 'text-[#38bdf8]', bg: 'from-[#0b2548] to-[#0a152e]' };
    case 'ZIP':
      return { Icon: FileArchive, color: 'text-[#93c5fd]', bg: 'from-[#102044] to-[#081126]' };
    case 'IMAGE':
    case 'CANVA':
      return { Icon: FileImage, color: 'text-[#60a5fa]', bg: 'from-[#0d2246] to-[#081229]' };
    case 'CODE':
      return { Icon: FileCode2, color: 'text-[#38bdf8]', bg: 'from-[#092140] to-[#060f24]' };
    default:
      return { Icon: FileText, color: 'text-[#cbd5e1]', bg: 'from-[#122242] to-[#081226]' };
  }
}

export function ResourceCard({
  item,
  authorized,
  bookmarked,
  completed = false,
  busy = false,
  onPreview,
  onDownload,
  onToggleBookmark,
  onToggleComplete,
}: ResourceCardProps) {
  const isPremium = item.section === 'premium';
  const { Icon, color, bg } = getFormatMeta(item.fileFormat);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#3b82f6]/20 bg-[#0b1630] shadow-[0_14px_40px_rgba(2,6,23,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#38bdf8]/55">
      {/* Thumbnail */}
      <div className={`relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br ${bg}`}>
        {item.thumbnailUrl ? (
          <img
            src={item.thumbnailUrl}
            alt={item.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="block h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
            <Icon className={`h-11 w-11 ${color} opacity-90`} aria-hidden="true" />
            <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#94a3b8]">
              {item.fileFormat}
            </span>
          </div>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060d1f]/85 via-transparent to-[#060d1f]/25"
        />

        {/* Top row: access badge + bookmark */}
        <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md ${
              isPremium
                ? 'border-[#38bdf8]/50 bg-[#0c234a]/85 text-[#e0f2fe]'
                : 'border-[#94a3b8]/40 bg-[#0e1b38]/85 text-[#cbd5e1]'
            }`}
          >
            {isPremium ? (
              <Sparkles className="h-3 w-3 text-[#38bdf8]" aria-hidden="true" />
            ) : (
              <GraduationCap className="h-3 w-3 text-[#60a5fa]" aria-hidden="true" />
            )}
            {isPremium ? 'Premium' : 'Student'}
          </span>

          <div className="flex items-center gap-1.5">
            {item.featured && (
              <span
                title="Featured resource"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#38bdf8]/40 bg-[#0b1f44]/85 text-[#38bdf8] backdrop-blur-md"
              >
                <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              </span>
            )}
            <button
              type="button"
              onClick={() => onToggleBookmark(item)}
              aria-label={bookmarked ? `Remove ${item.title} from bookmarks` : `Bookmark ${item.title}`}
              aria-pressed={bookmarked}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition-colors focus-visible:outline-2 focus-visible:outline-[#38bdf8] ${
                bookmarked
                  ? 'border-[#38bdf8] bg-[#2563eb] text-white'
                  : 'border-white/20 bg-[#060d1f]/75 text-[#cbd5e1] hover:border-[#38bdf8]/70 hover:text-white'
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${bookmarked ? 'fill-current' : ''}`} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Bottom thumbnail meta */}
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 text-[11px] font-medium text-[#e2e8f0]">
          <span className="truncate rounded-md bg-[#060d1f]/75 px-2 py-0.5 backdrop-blur-sm">
            {item.category}
          </span>
          <span className="shrink-0 rounded-md bg-[#060d1f]/75 px-2 py-0.5 font-mono text-[#93c5fd] backdrop-blur-sm">
            {item.fileFormat}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex-1">
          {item.courseTitle && (
            <p className="mb-1.5 truncate text-[11px] font-semibold tracking-wide text-[#38bdf8]">
              {item.courseTitle}
            </p>
          )}
          <h3 className="font-display text-lg font-semibold leading-snug text-[#f1f5f9] transition-colors group-hover:text-[#7dd3fc]">
            {item.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#94a3b8]">
            {item.description}
          </p>

          <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-white/10 pt-3 text-[11px]">
            <div>
              <dt className="text-[#64748b]">Format</dt>
              <dd className="mt-0.5 font-mono font-medium text-[#e2e8f0]">{item.fileFormat}</dd>
            </div>
            <div>
              <dt className="text-[#64748b]">Size</dt>
              <dd className="mt-0.5 truncate font-medium text-[#e2e8f0]">
                {item.fileSize || (item.fileFormat === 'VIDEO' ? 'Streaming' : '—')}
              </dd>
            </div>
            <div>
              <dt className="text-[#64748b]">Published</dt>
              <dd className="mt-0.5 tabular-nums font-medium text-[#e2e8f0]">
                {item.publishedDate}
              </dd>
            </div>
          </dl>
        </div>

        {/* Optional Student completion toggle */}
        {onToggleComplete && (
          <button
            type="button"
            onClick={() => onToggleComplete(item)}
            className={`mt-4 inline-flex min-h-[34px] w-full items-center justify-center gap-1.5 rounded-lg border text-xs font-medium transition-colors ${
              completed
                ? 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200'
                : 'border-white/10 bg-[#071128] text-[#94a3b8] hover:border-[#38bdf8]/40 hover:text-[#e2e8f0]'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            {completed ? 'Completed' : 'Mark as completed'}
          </button>
        )}

        {/* Actions */}
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onPreview(item)}
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-[#3b82f6]/35 bg-[#0f2042] px-3 text-xs font-semibold text-[#e2e8f0] transition-colors hover:border-[#38bdf8] hover:text-white focus-visible:outline-2 focus-visible:outline-[#38bdf8]"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            Preview
          </button>

          <button
            type="button"
            disabled={busy}
            onClick={() => onDownload(item)}
            className={`inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-[#38bdf8] ${
              authorized
                ? 'bg-[#2563eb] text-white hover:bg-[#3b82f6]'
                : 'border border-white/15 bg-[#071128] text-[#cbd5e1] hover:border-[#38bdf8]/50 hover:text-white'
            } disabled:opacity-60`}
          >
            {authorized ? (
              item.fileFormat === 'VIDEO' ? (
                <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
              )
            ) : (
              <Lock className="h-3.5 w-3.5 text-[#38bdf8]" aria-hidden="true" />
            )}
            {busy ? 'Checking...' : item.fileFormat === 'VIDEO' ? 'Watch' : 'Download'}
          </button>
        </div>
      </div>
    </article>
  );
}
