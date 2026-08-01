'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ExternalLink, Clock, FileText, Video, Mic2, MessageCircle, BarChart3 } from 'lucide-react'
import clsx from 'clsx'
import { featuredThinking } from '@/lib/thinking-data'
import type { ContentType } from '@/types'

const typeConfig: Record<ContentType, { label: string; badgeClass: string; icon: React.ElementType }> = {
  article:   { label: 'Article',   badgeClass: 'badge-article',   icon: FileText },
  video:     { label: 'Video',     badgeClass: 'badge-video',     icon: Video },
  talk:      { label: 'Talk',      badgeClass: 'badge-talk',      icon: Mic2 },
  interview: { label: 'Interview', badgeClass: 'badge-interview', icon: MessageCircle },
  report:    { label: 'Report',    badgeClass: 'badge-article',   icon: BarChart3 },
  podcast:   { label: 'Podcast',   badgeClass: 'badge-talk',      icon: Mic2 },
}

const filterTabs: { label: string; value: ContentType | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Articles', value: 'article' },
  { label: 'Videos', value: 'video' },
  { label: 'Talks', value: 'talk' },
  { label: 'Interviews', value: 'interview' },
  { label: 'Reports', value: 'report' },
]

export function FeaturedThinking() {
  const [activeFilter, setActiveFilter] = useState<ContentType | 'all'>('all')

  const displayed = activeFilter === 'all'
    ? featuredThinking
    : featuredThinking.filter((item) => item.type === activeFilter)

  return (
    <section
      className="section-py bg-white"
      aria-labelledby="featured-thinking-heading"
    >
      <div className="container-content">
        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="section-label mb-2">Featured thinking</p>
            <h2
              id="featured-thinking-heading"
              className="font-serif text-display-lg text-navy"
            >
              Latest articles, videos and talks.
            </h2>
          </div>
          <Link href="/thinking" className="btn-text flex-shrink-0">
            View all
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        {/* Filter tabs */}
        <div
          role="tablist"
          aria-label="Filter content by type"
          className="flex items-center gap-1 mb-8 overflow-x-auto pb-1 -mx-1 px-1"
        >
          {filterTabs.map(({ label, value }) => (
            <button
              key={value}
              role="tab"
              aria-selected={activeFilter === value}
              onClick={() => setActiveFilter(value)}
              className={clsx(
                'flex-shrink-0 px-4 py-1.5 rounded-full font-sans font-medium text-body-sm transition-colors duration-150',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2',
                activeFilter === value
                  ? 'bg-teal text-white'
                  : 'text-text-secondary hover:text-navy hover:bg-cream-dark'
              )}
            >
              {label}
              {activeFilter === value && (
                <span
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal rounded-full"
                  aria-hidden="true"
                />
              )}
            </button>
          ))}
        </div>

        {/* Content grid */}
        {displayed.length > 0 ? (
          <ul
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            role="list"
            aria-live="polite"
            aria-label={`Showing ${displayed.length} ${activeFilter === 'all' ? '' : activeFilter} items`}
          >
            {displayed.map((item) => {
              const config = typeConfig[item.type]
              const TypeIcon = config.icon
              const isExternal = item.href.startsWith('http')
              return (
                <li key={item.id}>
                  <article className="card h-full flex flex-col overflow-hidden">
                    {/* Thumbnail */}
                    <div className="relative aspect-[16/9] bg-navy-lighter overflow-hidden">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt=""
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-navy-lighter to-teal-lighter">
                          <TypeIcon size={32} className="text-teal opacity-60" aria-hidden="true" />
                        </div>
                      )}
                      {/* Video play overlay */}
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
                            <ExternalLink
                              size={13}
                              className="inline-block ml-1 mb-0.5 opacity-60"
                              aria-label="(opens in new tab)"
                            />
                          )}
                        </a>
                      </h3>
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
                              <Clock size={12} aria-hidden="true" />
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
          <p className="font-sans text-body-md text-text-muted text-center py-12">
            No items found for this filter.
          </p>
        )}
      </div>
    </section>
  )
}
