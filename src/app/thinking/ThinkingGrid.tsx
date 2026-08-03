'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Clock, ExternalLink, FileText, Video, Mic2, MessageCircle, Radio } from 'lucide-react'
import clsx from 'clsx'
import { thinkingItems } from '@/lib/thinking-data'
import type { ContentType, ThinkingTheme } from '@/types'

const typeConfig: Record<ContentType, { label: string; badgeClass: string; icon: React.ElementType }> = {
  article:   { label: 'Article',   badgeClass: 'badge-article',   icon: FileText },
  video:     { label: 'Video',     badgeClass: 'badge-video',     icon: Video },
  talk:      { label: 'Talk',      badgeClass: 'badge-talk',      icon: Mic2 },
  interview: { label: 'Interview', badgeClass: 'badge-interview', icon: MessageCircle },
  podcast:   { label: 'Podcast',   badgeClass: 'badge-talk',      icon: Radio },
}

const formatTabs: { label: string; value: ContentType | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Articles', value: 'article' },
  { label: 'Videos', value: 'video' },
  { label: 'Talks', value: 'talk' },
  { label: 'Interviews', value: 'interview' },
  { label: 'Podcast', value: 'podcast' },
]

const themeTabs: { label: string; value: ThinkingTheme | 'all' }[] = [
  { label: 'All themes', value: 'all' },
  { label: 'Participation & systems', value: 'participation-systems' },
  { label: 'Social enterprise & solidarity', value: 'social-enterprise-solidarity' },
  { label: 'Neuroinclusion & accessibility', value: 'neuroinclusion-accessibility' },
  { label: 'Race, class & belonging', value: 'race-class-belonging' },
  { label: 'Technology, work & future', value: 'technology-work-future' },
]

export function ThinkingGrid() {
  const [activeFormat, setActiveFormat] = useState<ContentType | 'all'>('all')
  const [activeTheme, setActiveTheme] = useState<ThinkingTheme | 'all'>('all')

  const displayed = thinkingItems.filter((item) => {
    const formatMatch = activeFormat === 'all' || item.type === activeFormat
    const themeMatch = activeTheme === 'all' || item.theme === activeTheme
    return formatMatch && themeMatch
  })

  return (
    <section className="section-py bg-white" aria-labelledby="thinking-grid-heading">
      <div className="container-content">
        <h2 id="thinking-grid-heading" className="sr-only">
          All published work
        </h2>

        {/* Theme filters */}
        <div
          role="tablist"
          aria-label="Filter content by theme"
          className="flex flex-wrap gap-1 mb-4"
        >
          {themeTabs.map(({ label, value }) => (
            <button
              key={value}
              role="tab"
              aria-selected={activeTheme === value}
              onClick={() => setActiveTheme(value)}
              className={clsx(
                'px-4 py-1.5 rounded-full font-sans font-medium text-body-sm transition-colors duration-150 max-w-full overflow-wrap-break-word',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2',
                activeTheme === value
                  ? 'bg-navy text-white'
                  : 'text-text-secondary hover:text-navy hover:bg-cream-dark'
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Format filters */}
        <div
          role="tablist"
          aria-label="Filter content by format"
          className="flex flex-wrap gap-1 mb-2"
        >
          {formatTabs.map(({ label, value }) => (
            <button
              key={value}
              role="tab"
              aria-selected={activeFormat === value}
              onClick={() => setActiveFormat(value)}
              className={clsx(
                'px-4 py-1.5 rounded-full font-sans font-medium text-body-sm transition-colors duration-150 max-w-full overflow-wrap-break-word',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2',
                activeFormat === value
                  ? 'bg-teal text-white'
                  : 'text-text-secondary hover:text-navy hover:bg-cream-dark'
              )}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="font-sans text-body-sm text-text-muted mb-8">
          {displayed.length} item{displayed.length !== 1 ? 's' : ''}
        </p>

        {/* Grid */}
        {displayed.length > 0 ? (
          <ul
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            role="list"
            aria-live="polite"
            aria-label={`Showing ${displayed.length} items`}
          >
            {displayed.map((item) => {
              const config = typeConfig[item.type]
              const TypeIcon = config.icon
              const isExternal = item.href.startsWith('http')
              return (
                <li key={item.id}>
                  <article className="card h-full flex flex-col group">
                    {/* Thumbnail */}
                    <div className="relative aspect-[16/9] bg-navy-lighter overflow-hidden">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-navy-lighter to-teal-lighter">
                          <TypeIcon size={32} className="text-teal opacity-50" aria-hidden="true" />
                        </div>
                      )}
                      {(item.type === 'video' || item.type === 'talk') && (
                        <div
                          className="absolute inset-0 flex items-center justify-center bg-navy/30"
                          aria-hidden="true"
                        >
                          <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center">
                            <Video size={16} className="text-navy ml-0.5" />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-5 flex flex-col flex-1">
                      <span className={clsx('badge mb-3 self-start', config.badgeClass)}>
                        {config.label}
                      </span>
                      <h3 className="font-serif font-bold text-display-sm text-navy mb-2 flex-1">
                        <a
                          href={item.href}
                          target={isExternal ? '_blank' : undefined}
                          rel={isExternal ? 'noopener noreferrer' : undefined}
                          className="hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 rounded transition-colors duration-150"
                        >
                          {item.title}
                          {isExternal && (
                            <>
                              <ExternalLink
                                size={12}
                                className="inline-block ml-1 mb-0.5 opacity-50"
                                aria-hidden="true"
                              />
                              <span className="sr-only"> (opens in new tab)</span>
                            </>
                          )}
                        </a>
                      </h3>
                      {item.excerpt && (
                        <p className="font-sans text-body-sm text-text-secondary mb-3 line-clamp-2">
                          {item.excerpt}
                        </p>
                      )}
                      <p className="font-sans text-body-sm text-text-secondary mb-1">
                        {item.publication}
                      </p>
                      <div className="flex items-center gap-2 font-sans text-body-sm text-text-muted">
                        <time dateTime={item.date}>
                          {new Date(item.date + '-01').toLocaleDateString('en-GB', {
                            month: 'short',
                            year: 'numeric',
                          })}
                        </time>
                        {(item.readTime || item.watchTime) && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="flex items-center gap-1">
                              <Clock size={11} aria-hidden="true" />
                              {item.readTime || item.watchTime}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </article>
                </li>
              )
            })}
          </ul>
        ) : (
          <p className="font-sans text-body-md text-text-muted text-center py-16">
            No items found for this filter combination.
          </p>
        )}
      </div>
    </section>
  )
}
