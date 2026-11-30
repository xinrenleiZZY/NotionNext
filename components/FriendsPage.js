'use client'

import FRIENDS from '@/conf/friends.config'
import LazyImage from '@/components/LazyImage'
import { useGlobal } from '@/lib/global'
import { useState } from 'react'

const SocialLink = ({ href, children, className = '', style }) => (
  <a
    href={href}
    target={href?.startsWith('http') ? '_blank' : undefined}
    rel='noopener noreferrer'
    className={`no-underline transition hover:-translate-y-0.5 ${className}`}
    style={style}
  >
    {children}
  </a>
)

export default function FriendsPage() {
  const { isDarkMode } = useGlobal()
  const [copied, setCopied] = useState(false)
  const theme = isDarkMode
    ? {
        accent: '#78e2c2',
        heading: '#f4fbf8',
        meta: 'rgba(232, 246, 241, 0.72)',
        border: 'rgba(255, 255, 255, 0.14)',
        divider: 'rgba(255, 255, 255, 0.12)',
        chipBg: 'rgba(120, 226, 194, 0.13)',
        chipText: '#a7efdd',
        cardA:
          'linear-gradient(135deg, rgba(19, 52, 47, .86), rgba(35, 37, 42, .88))',
        cardB:
          'linear-gradient(135deg, rgba(62, 35, 48, .84), rgba(26, 38, 43, .9))',
        cardBorderA: 'rgba(120, 226, 194, 0.28)',
        cardBorderB: 'rgba(223, 153, 182, 0.24)',
        cardShadow: '0 20px 50px rgba(0, 0, 0, 0.18)',
        panelBg:
          'linear-gradient(145deg, rgba(18, 45, 40, .82), rgba(45, 30, 42, .8))',
        panelBorder: 'rgba(120, 226, 194, 0.22)',
        bookmarkBg: 'rgba(12, 23, 23, 0.72)',
        templateBg: 'rgba(9, 26, 24, 0.72)',
        buttonText: '#07201b',
        heroBg:
          'linear-gradient(135deg, color-mix(in oklch, var(--card-bg) 92%, transparent), color-mix(in oklch, var(--primary) 8%, transparent))',
        heroShadow: 'var(--shadow-navbar)'
      }
    : {
        accent: '#0f766e',
        heading: '#14241f',
        meta: '#4d625d',
        border: '#b7d6ce',
        divider: '#c9ded9',
        chipBg: '#d9f1e9',
        chipText: '#0d685c',
        cardA: 'linear-gradient(135deg, #e9f8f2 0%, #fbfffd 62%, #f7fcf9 100%)',
        cardB: 'linear-gradient(135deg, #fff0f5 0%, #fffbfd 62%, #ffffff 100%)',
        cardBorderA: '#a7cec3',
        cardBorderB: '#e3c5d2',
        cardShadow: '0 14px 36px rgba(26, 86, 72, 0.10)',
        panelBg: 'linear-gradient(145deg, #ffffff 0%, #edf8f3 100%)',
        panelBorder: '#b7d6ce',
        bookmarkBg: '#fffdfb',
        templateBg: '#e5f4ee',
        buttonText: '#ffffff',
        heroBg:
          'linear-gradient(135deg, #fffefd 0%, #edf9f4 58%, #fff0f5 100%)',
        heroShadow: '0 24px 55px rgba(26, 86, 72, 0.12)'
      }

  const copyTemplate = async () => {
    try {
      await navigator.clipboard.writeText(FRIENDS.application.template)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch (e) {
      setCopied(false)
    }
  }

  return (
    <main
      className='relative mx-auto w-full max-w-[1180px] px-4 pb-24 pt-8 md:px-6 md:pt-10'
      style={{
        '--friend-accent': theme.accent,
        '--friend-heading': theme.heading,
        '--friend-meta': theme.meta,
        '--friend-border': theme.border,
        '--friend-divider': theme.divider,
        '--friend-chip-bg': theme.chipBg,
        '--friend-chip-text': theme.chipText,
        '--friend-button-text': theme.buttonText
      }}
    >
      <section
        className='relative overflow-hidden rounded-[2rem] border px-6 py-8 md:px-10 md:py-11'
        style={{
          borderColor: theme.border,
          background: theme.heroBg,
          boxShadow: theme.heroShadow
        }}
      >
        <div
          className='pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border opacity-40'
          style={{ borderColor: theme.accent }}
        />
        <div
          className='pointer-events-none absolute right-10 top-10 h-32 w-32 rounded-full border opacity-20'
          style={{ borderColor: theme.accent }}
        />
        <div className='relative grid gap-8 md:grid-cols-[minmax(0,1fr)_260px] md:items-end'>
          <div>
            <p
              className='text-[10px] font-bold uppercase tracking-[0.28em]'
              style={{ color: 'var(--friend-accent)' }}
            >
              {FRIENDS.eyebrow}
            </p>
            <h1
              className='mt-3 text-4xl font-black tracking-tight md:text-6xl'
              style={{ color: 'var(--friend-heading)' }}
            >
              {FRIENDS.title}
            </h1>
            <p
              className='mt-4 max-w-2xl text-sm leading-7 md:text-base'
              style={{ color: 'var(--friend-meta)' }}
            >
              {FRIENDS.description}
            </p>
          </div>
          <div
            className='relative overflow-hidden rounded-3xl border p-5'
            style={{
              borderColor: isDarkMode ? 'rgba(120, 226, 194, 0.18)' : '#234c45',
              background: isDarkMode
                ? 'linear-gradient(145deg, rgba(5, 12, 24, 0.9), rgba(14, 41, 48, 0.72))'
                : 'linear-gradient(145deg, #123b34, #24313c)',
              boxShadow: isDarkMode
                ? 'none'
                : '0 16px 35px rgba(18, 59, 52, 0.18)'
            }}
          >
            <p className='font-mono text-[10px] tracking-[0.22em] text-white/45'>
              FRIEND NETWORK
            </p>
            <div className='mt-5 flex items-end justify-between gap-4'>
              <div>
                <strong className='block font-serif text-3xl font-medium text-white'>
                  {String(FRIENDS.friends.length).padStart(2, '0')}
                </strong>
                <span className='mt-1 block text-xs text-white/55'>
                  常驻伙伴
                </span>
              </div>
              <div className='text-right'>
                <strong className='block font-serif text-3xl font-medium text-[#78e2c2]'>
                  {String(FRIENDS.bookmarks.length).padStart(2, '0')}
                </strong>
                <span className='mt-1 block text-xs text-white/55'>
                  收藏书签
                </span>
              </div>
            </div>
            <div className='mt-5 h-px w-full bg-white/12'>
              <div className='h-px w-2/3 bg-[#78e2c2]' />
            </div>
          </div>
        </div>
      </section>

      <section className='mt-12'>
        <div className='mb-5 flex flex-wrap items-end justify-between gap-3'>
          <div>
            <p
              className='text-[10px] font-bold tracking-[0.25em]'
              style={{ color: 'var(--friend-accent)' }}
            >
              ALWAYS ON
            </p>
            <h2
              className='mt-1 text-2xl font-black tracking-tight md:text-3xl'
              style={{ color: 'var(--friend-heading)' }}
            >
              常驻伙伴
            </h2>
          </div>
          <span
            className='rounded-full border px-3 py-1.5 font-mono text-[10px] tracking-[0.14em]'
            style={{
              borderColor: 'var(--friend-border)',
              background: isDarkMode
                ? 'transparent'
                : 'rgba(255, 255, 255, 0.64)',
              color: 'var(--friend-meta)'
            }}
          >
            LINK STATUS · ACTIVE
          </span>
        </div>

        <div className='grid gap-5 md:grid-cols-2'>
          {FRIENDS.friends.map((friend, index) => (
            <SocialLink
              key={friend.href}
              href={friend.href}
              className='group relative block overflow-hidden rounded-3xl border p-5 md:p-6'
              style={{
                borderColor:
                  index === 0 ? theme.cardBorderA : theme.cardBorderB,
                background: index === 0 ? theme.cardA : theme.cardB,
                boxShadow: theme.cardShadow
              }}
            >
              <div
                className='absolute inset-0'
                style={{
                  opacity: isDarkMode ? 0.7 : 0.42,
                  background:
                    index === 0
                      ? 'linear-gradient(135deg, rgba(120,226,194,.16), transparent 58%)'
                      : 'linear-gradient(135deg, rgba(217,108,158,.16), transparent 58%)'
                }}
              />
              <div className='relative flex items-start gap-4'>
                <LazyImage
                  src={friend.avatar}
                  alt={friend.name}
                  width={84}
                  height={84}
                  className='h-[84px] w-[84px] shrink-0 rounded-2xl border-2 object-cover shadow-lg'
                  style={{ borderColor: 'var(--card-bg)' }}
                />
                <div className='min-w-0 flex-1'>
                  <div className='flex items-start justify-between gap-3'>
                    <div>
                      <span
                        className='rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wider'
                        style={{
                          background: 'var(--friend-accent)',
                          color: 'var(--friend-button-text)'
                        }}
                      >
                        {friend.badge}
                      </span>
                      <h3
                        className='mt-2 truncate text-xl font-black'
                        style={{ color: 'var(--friend-heading)' }}
                      >
                        {friend.name}
                      </h3>
                      <p
                        className='mt-0.5 font-mono text-[11px]'
                        style={{ color: 'var(--friend-meta)' }}
                      >
                        {friend.handle}
                      </p>
                    </div>
                    <span
                      className='text-xl transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1'
                      style={{ color: 'var(--friend-accent)' }}
                    >
                      ↗
                    </span>
                  </div>
                  <p
                    className='mt-3 text-xs leading-6 md:text-sm'
                    style={{ color: 'var(--friend-meta)' }}
                  >
                    {friend.description}
                  </p>
                </div>
              </div>
              <div className='relative mt-5 flex flex-wrap gap-2'>
                {friend.tags.map(tag => (
                  <span
                    key={tag}
                    className='rounded-full px-2.5 py-1 text-[10px] font-semibold'
                    style={{
                      background: 'var(--friend-chip-bg)',
                      color: 'var(--friend-chip-text)'
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div
                className='relative mt-5 flex items-center justify-between border-t pt-4 text-[11px]'
                style={{
                  borderColor: 'var(--friend-divider)',
                  color: 'var(--friend-meta)'
                }}
              >
                <span>前往主页</span>
                <span className='font-mono tracking-wider'>CONNECTED</span>
              </div>
            </SocialLink>
          ))}
        </div>
      </section>

      <section className='mt-12 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]'>
        <div>
          <p
            className='text-[10px] font-bold tracking-[0.25em]'
            style={{ color: 'var(--friend-accent)' }}
          >
            BOOKMARKS
          </p>
          <h2
            className='mt-1 text-2xl font-black tracking-tight md:text-3xl'
            style={{ color: 'var(--friend-heading)' }}
          >
            收藏书签
          </h2>
          <p
            className='mt-2 text-sm leading-6'
            style={{ color: 'var(--friend-meta)' }}
          >
            不是搜索引擎式收藏，只留下会再次打开、并且长期有效的入口。
          </p>
          <div className='mt-5 grid gap-3'>
            {FRIENDS.bookmarks.map(bookmark => (
              <SocialLink
                key={bookmark.href}
                href={bookmark.href}
                className='group flex items-center justify-between rounded-2xl border px-4 py-4'
                style={{
                  borderColor: 'var(--friend-border)',
                  background: theme.bookmarkBg,
                  boxShadow: isDarkMode
                    ? 'none'
                    : '0 8px 22px rgba(26, 86, 72, 0.07)'
                }}
              >
                <span className='min-w-0'>
                  <span className='flex items-center gap-2'>
                    <span
                      className='font-mono text-[9px] font-bold tracking-[0.16em]'
                      style={{ color: 'var(--friend-accent)' }}
                    >
                      {bookmark.label}
                    </span>
                    <strong
                      className='truncate text-sm'
                      style={{ color: 'var(--friend-heading)' }}
                    >
                      {bookmark.title}
                    </strong>
                  </span>
                  <span
                    className='mt-1 block text-xs'
                    style={{ color: 'var(--friend-meta)' }}
                  >
                    {bookmark.description}
                  </span>
                </span>
                <span
                  className='ml-4 shrink-0 transition-transform group-hover:translate-x-1'
                  style={{ color: 'var(--friend-accent)' }}
                >
                  →
                </span>
              </SocialLink>
            ))}
          </div>
        </div>

        <div
          className='rounded-3xl border p-5 md:p-7'
          style={{
            borderColor: theme.panelBorder,
            background: theme.panelBg,
            boxShadow: theme.cardShadow
          }}
        >
          <p
            className='font-mono text-[10px] tracking-[0.22em]'
            style={{ color: 'var(--friend-accent)' }}
          >
            APPLY FOR A LINK
          </p>
          <h2
            className='mt-2 text-2xl font-black'
            style={{ color: 'var(--friend-heading)' }}
          >
            {FRIENDS.application.title}
          </h2>
          <p
            className='mt-3 text-sm leading-7'
            style={{ color: 'var(--friend-meta)' }}
          >
            {FRIENDS.application.description}
          </p>
          <pre
            className='mt-5 overflow-x-auto whitespace-pre-wrap rounded-2xl border p-4 font-mono text-[11px] leading-6'
            style={{
              borderColor: 'var(--friend-divider)',
              background: theme.templateBg,
              color: 'var(--friend-heading)'
            }}
          >
            {FRIENDS.application.template}
          </pre>
          <div className='mt-4 flex flex-wrap gap-2'>
            <button
              type='button'
              onClick={() => {
                copyTemplate()
              }}
              className='cursor-pointer rounded-full border-0 px-4 py-2 text-xs font-semibold'
              style={{
                background: 'var(--friend-accent)',
                color: 'var(--friend-button-text)'
              }}
            >
              {copied ? '已复制' : '复制友链资料'}
            </button>
            <SocialLink
              href={FRIENDS.application.github}
              className='inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold'
              style={{
                borderColor: 'var(--friend-border)',
                color: 'var(--friend-heading)'
              }}
            >
              GitHub
            </SocialLink>
            <SocialLink
              href={FRIENDS.application.email}
              className='inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold'
              style={{
                borderColor: 'var(--friend-border)',
                color: 'var(--friend-heading)'
              }}
            >
              邮箱
            </SocialLink>
          </div>
        </div>
      </section>
    </main>
  )
}
