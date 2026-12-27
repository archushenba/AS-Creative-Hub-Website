import { ArrowUpRight, BookOpen, Download, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ArticleDoc, isSafeUrl } from '../lib/firestoreApi';

interface ResourcesSectionProps {
  articles: ArticleDoc[];
  loading: boolean;
}

export function ResourcesSection({ articles, loading }: ResourcesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState<ArticleDoc | null>(null);

  const categories = useMemo(() => {
    const set = new Set<string>(['All']);
    for (const item of articles) {
      if (item.category?.trim()) set.add(item.category.trim());
    }
    return Array.from(set);
  }, [articles]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((item) => {
      const catOk = selectedCategory === 'All' || item.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [articles, selectedCategory, searchQuery]);

  return (
    <section id="resources" className="border-b border-hairline bg-charcoal py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-gold">Blog &amp; Learning Resources</p>
            <h2
              className="font-display mt-2 text-balance font-bold tracking-[-0.025em] text-ivory"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              Guides, tutorials, and creative industry insights
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Read studio-published articles on graphic design, AI workflows, freelancing, and
              digital marketing—updated directly from our editorial console.
            </p>
          </div>

          {articles.length > 0 && (
            <div className="relative w-full lg:max-w-xs">
              <label htmlFor="resources-search" className="sr-only">
                Search blog articles and resources
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="resources-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search guides..."
                className="min-h-[42px] w-full rounded-md border border-hairline bg-obsidian pl-10 pr-9 text-sm text-ivory placeholder:text-muted/60 focus:border-gold focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-muted hover:text-ivory"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          )}
        </div>

        {categories.length > 1 && (
          <div className="mt-8 flex flex-wrap items-center gap-2 border-b border-hairline pb-4">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[38px] shrink-0 rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-gold text-[#070709]'
                      : 'bg-obsidian text-muted hover:bg-surface hover:text-ivory'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        {loading ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-48 animate-pulse rounded-2xl border border-hairline bg-obsidian"
              />
            ))}
          </div>
        ) : articles.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-hairline bg-obsidian p-8 md:p-10">
            <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-4">
                <BookOpen className="mt-1 h-6 w-6 shrink-0 text-gold" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-lg font-semibold text-ivory">
                    New tutorials and learning guides are on the way
                  </h3>
                  <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted">
                    Published articles and downloadable checklists appear here once added by the
                    AS Creative Hub editorial team. Explore our 15 academy course syllabi in the
                    meantime.
                  </p>
                </div>
              </div>
              <a
                href="#academy"
                className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-md border border-hairline bg-charcoal px-4 py-2 text-sm font-medium text-ivory transition-colors hover:border-gold hover:text-gold"
              >
                Explore Academy
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-hairline bg-obsidian p-8 text-center">
            <p className="font-display text-lg font-semibold text-ivory">
              No resources matched “{searchQuery}”
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-4 inline-flex min-h-[40px] items-center rounded-md bg-gold px-4 py-2 text-sm font-semibold text-[#070709]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((article) => (
              <article
                key={article.id}
                className="flex flex-col justify-between rounded-2xl border border-hairline bg-obsidian p-6 transition-colors hover:border-gold/45"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-muted">
                    <span className="font-medium text-coral">{article.category}</span>
                    {article.readTime && <span>{article.readTime}</span>}
                  </div>
                  <h3 className="font-display mt-3 text-xl font-semibold leading-snug text-ivory">
                    {article.title}
                  </h3>
                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted">
                    {article.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-hairline pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-gold transition-colors hover:text-gold-hover"
                  >
                    Read article
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  {article.downloadUrl && isSafeUrl(article.downloadUrl) && (
                    <a
                      href={article.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-ivory/80 hover:text-coral"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      {article.downloadLabel || 'Resource'}
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-reader-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040406]/90 p-4 backdrop-blur-md"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-hairline bg-charcoal shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-hairline bg-obsidian px-6 py-4">
              <p className="text-xs text-muted">
                <span className="font-medium text-coral">{activeArticle.category}</span>
                {activeArticle.readTime && ` · ${activeArticle.readTime}`}
              </p>
              <button
                type="button"
                aria-label="Close article reader"
                onClick={() => setActiveArticle(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-hairline text-ivory hover:border-coral hover:text-coral"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="overflow-y-auto px-6 py-7">
              <h3
                id="article-reader-title"
                className="font-display text-2xl font-bold tracking-tight text-ivory md:text-3xl"
              >
                {activeArticle.title}
              </h3>
              {activeArticle.author && (
                <p className="mt-2 text-xs text-muted">By {activeArticle.author}</p>
              )}
              <p className="mt-4 text-base leading-[1.75] text-ivory/90">
                {activeArticle.summary}
              </p>
              <div className="mt-6 space-y-4 border-t border-hairline pt-6 text-sm leading-[1.85] text-muted whitespace-pre-line">
                {activeArticle.body}
              </div>
              {activeArticle.downloadUrl && isSafeUrl(activeArticle.downloadUrl) && (
                <div className="mt-8 border-t border-hairline pt-5">
                  <a
                    href={activeArticle.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-[#070709] hover:bg-gold-hover"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    {activeArticle.downloadLabel || 'Download Resource'}
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
