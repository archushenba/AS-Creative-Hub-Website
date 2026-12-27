import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { useEffect } from 'react';
import { isSafeUrl } from '../lib/firestoreApi';
import { PortfolioProject } from '../utils/studioData';
import { ArtworkCard } from './ArtworkCard';
import { BeforeAfterCompare } from './BeforeAfterCompare';

interface LightboxModalProps {
  project: PortfolioProject | null;
  projects: PortfolioProject[];
  onClose: () => void;
  onSelectProject: (project: PortfolioProject) => void;
  onStartSimilar: (categoryLabel: string) => void;
}

export function LightboxModal({
  project,
  projects,
  onClose,
  onSelectProject,
  onStartSimilar,
}: LightboxModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && projects.length > 1) {
        const idx = projects.findIndex((p) => p.id === project.id);
        onSelectProject(projects[(idx + 1) % projects.length]);
      } else if (event.key === 'ArrowLeft' && projects.length > 1) {
        const idx = projects.findIndex((p) => p.id === project.id);
        onSelectProject(projects[(idx - 1 + projects.length) % projects.length]);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, projects, onClose, onSelectProject]);

  if (!project) return null;

  const currentIndex = projects.findIndex((p) => p.id === project.id);
  const canNavigate = projects.length > 1 && currentIndex !== -1;

  const showBeforeAfter =
    Boolean(project.beforeImageUrl) &&
    Boolean(project.imageUrl) &&
    isSafeUrl(project.beforeImageUrl) &&
    isSafeUrl(project.imageUrl);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#020908]/92 p-4 backdrop-blur-md md:p-8"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-emerald-line bg-emerald-deep shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-emerald-line px-5 py-4 md:px-7">
          <div className="text-xs text-mist">
            <span className={project.accent === 'gold' ? 'text-cyan font-medium' : 'text-violet-soft font-medium'}>
              {project.category}
            </span>
            <span aria-hidden="true"> · </span>
            <span className="tabular-nums">{project.year}</span>
            {canNavigate && (
              <>
                <span aria-hidden="true"> · </span>
                <span className="tabular-nums">
                  {currentIndex + 1} / {projects.length}
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            {canNavigate && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    onSelectProject(projects[(currentIndex - 1 + projects.length) % projects.length])
                  }
                  aria-label="Previous project"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-emerald-line text-pearl transition-colors hover:border-cyan hover:text-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectProject(projects[(currentIndex + 1) % projects.length])}
                  aria-label="Next project"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-emerald-line text-pearl transition-colors hover:border-cyan hover:text-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project viewer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-emerald-line text-pearl transition-colors hover:border-violet-soft hover:text-violet-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="aspect-[4/3] w-full bg-emerald-void lg:col-span-7 lg:aspect-auto lg:min-h-[420px]">
            {showBeforeAfter && project.beforeImageUrl && project.imageUrl ? (
              <BeforeAfterCompare
                beforeUrl={project.beforeImageUrl}
                afterUrl={project.imageUrl}
                alt={project.imageAlt}
              />
            ) : (
              <ArtworkCard project={project} className="h-full w-full" />
            )}
          </div>

          <div className="flex flex-col justify-between p-6 md:p-8 lg:col-span-5">
            <div>
              <p className="text-xs text-mist">{project.client}</p>
              <h3
                id="lightbox-title"
                className="font-display mt-2 text-2xl font-bold tracking-tight text-pearl"
              >
                {project.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-mist">{project.summary}</p>

              <div className="mt-6 border-t border-emerald-line pt-5">
                <h4 className="text-xs font-semibold text-cyan">Creative Direction</h4>
                <p className="mt-2 text-sm leading-relaxed text-pearl/90">{project.challenge}</p>
              </div>

              <div className="mt-6 border-t border-emerald-line pt-5">
                <h4 className="text-xs font-semibold text-violet-soft">Key Deliverables</h4>
                <ul className="mt-2.5 space-y-2 text-sm text-mist">
                  {project.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 space-y-3 border-t border-emerald-line pt-5">
              {project.videoUrl && isSafeUrl(project.videoUrl) && (
                <a
                  href={project.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-emerald-line text-sm font-medium text-pearl transition-colors hover:border-violet-soft hover:text-violet-soft"
                >
                  Watch project video
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={() => onStartSimilar(project.category)}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-cyan px-5 py-2.5 text-sm font-semibold text-[#030d0c] transition-colors hover:bg-cyan-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
              >
                Inquire about a similar project
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
