'use client'

import {
  BookIcon,
  CodeIcon,
  GlobeIcon,
  HomeIcon,
  InfoIcon,
  KebabHorizontalIcon,
  QuestionIcon,
} from '@primer/octicons-react'
import cx from 'classnames'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import {
  AppLocale,
  getLocalizedPath,
  getMessages,
  stripLocalePrefix,
  switchLocalePath,
} from '@/lib/i18n'
import { openShortcutsHelp } from '@/lib/keyboardShortcuts'

import LogoAnimated from '../public/logo-animated.webp'
import SiteSearch from './SiteSearch'

const NightSwitch = dynamic(() => import('./NightSwitch'), {
  ssr: false,
})

type HeaderProps = {
  locale: AppLocale
}

const Header = ({ locale }: HeaderProps) => {
  const router = useRouter()
  const pathname = usePathname() ?? '/'
  const currentPath = stripLocalePrefix(pathname)
  const copy = getMessages(locale)
  const nextLocale = locale === 'en' ? 'zh-TW' : 'en'
  const nextLocaleLabel = copy.languageNames[nextLocale]
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const mobileMenuRef = useRef<HTMLDivElement>(null)

  const items = [
    {
      baseHref: '/',
      text: copy.nav.home,
      href: getLocalizedPath('/', locale),
      icon: HomeIcon,
    },
    {
      baseHref: '/blog',
      text: copy.nav.blog,
      href: getLocalizedPath('/blog', locale),
      icon: BookIcon,
    },
    {
      baseHref: '/projects',
      text: copy.nav.projects,
      href: getLocalizedPath('/projects', locale),
      icon: CodeIcon,
    },
    {
      baseHref: '/about',
      text: copy.nav.about,
      href: getLocalizedPath('/about', locale),
      icon: InfoIcon,
    },
  ]

  const small = !items.map((item) => item.baseHref).includes(currentPath)

  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return
    }

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target

      if (!(target instanceof Node)) {
        return
      }

      if (mobileMenuRef.current?.contains(target)) {
        return
      }

      setIsMobileMenuOpen(false)
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('touchstart', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('touchstart', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isMobileMenuOpen])

  const switchLocale = () => {
    router.push(switchLocalePath(pathname, nextLocale))
  }

  return (
    <>
      <div
        className={cx(
          'd-flex text-center color-bg-subtle py-4 px-3 header-block flex-items-center',
          { small, 'flex-column': !small, 'flex-justify-center': small },
        )}
      >
        <div
          className={cx('CircleBadge user-select-none', {
            'CircleBadge--small': small,
            'CircleBadge--large': !small,
            'mr-2': small,
            'mb-1': !small,
          })}
          style={{ overflow: 'hidden', backgroundColor: '#F5CC7F' }}
        >
          <Image
            src={LogoAnimated}
            alt="Daily Oops"
            // Animated WebP: bypass the optimizer to preserve animation.
            unoptimized
            preload
            style={{ height: 'auto', maxWidth: '90%' }}
          />
        </div>

        <h1 className="d-flex flex-items-center flex-justify-center">
          Daily Oops!
        </h1>
      </div>

      <nav
        aria-label="Primary"
        className="UnderlineNav site-header-nav color-bg-subtle px-3 position-sticky top-0"
        style={{ zIndex: 99 }}
      >
        <div className="site-nav">
          <div
            className="UnderlineNav-body site-nav-tabs"
            style={{ maxWidth: '100%' }}
          >
            {items.map((item) => {
              const isCurrent = item.baseHref === currentPath

              return (
                <Link
                  href={item.href}
                  key={item.href}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={cx('UnderlineNav-item', {
                    selected: isCurrent,
                  })}
                >
                  {item.icon ? (
                    <>
                      <item.icon className="UnderlineNav-octicon" />
                      <span>{item.text}</span>
                    </>
                  ) : (
                    item.text
                  )}
                </Link>
              )
            })}
          </div>

          <SiteSearch locale={locale} variant="nav-desktop" />

          <div className="site-mobile-actions">
            <SiteSearch locale={locale} variant="nav-mobile" />

            <div className="site-mobile-menu" ref={mobileMenuRef}>
              <button
                type="button"
                className={cx('UnderlineNav-item site-mobile-menu-trigger', {
                  selected: isMobileMenuOpen,
                })}
                aria-expanded={isMobileMenuOpen}
                aria-haspopup="menu"
                aria-controls={
                  isMobileMenuOpen ? 'site-mobile-menu-panel' : undefined
                }
                onClick={() => setIsMobileMenuOpen((open) => !open)}
              >
                <KebabHorizontalIcon className="UnderlineNav-octicon" />
                <span>{copy.nav.more}</span>
              </button>

              {isMobileMenuOpen ? (
                <div
                  className="site-mobile-menu-panel"
                  id="site-mobile-menu-panel"
                  role="menu"
                  aria-label={copy.nav.more}
                >
                  <button
                    type="button"
                    className="site-mobile-menu-item"
                    role="menuitem"
                    onClick={() => {
                      setIsMobileMenuOpen(false)
                      switchLocale()
                    }}
                  >
                    <span className="site-mobile-menu-item-label">
                      <GlobeIcon className="UnderlineNav-octicon" />
                      <span>{copy.languageSwitch}</span>
                    </span>
                    <span className="site-mobile-menu-item-value">
                      {nextLocaleLabel}
                    </span>
                  </button>

                  <NightSwitch
                    label={copy.themeToggle}
                    lightLabel={copy.themeLight}
                    darkLabel={copy.themeDark}
                    systemLabel={copy.themeSystem}
                    className="site-mobile-menu-item"
                    role="menuitem"
                    variant="menu"
                    onPress={() => setIsMobileMenuOpen(false)}
                  />

                  <button
                    type="button"
                    className="site-mobile-menu-item"
                    role="menuitem"
                    onClick={() => {
                      setIsMobileMenuOpen(false)
                      openShortcutsHelp()
                    }}
                  >
                    <span className="site-mobile-menu-item-label">
                      <QuestionIcon className="UnderlineNav-octicon" />
                      <span>{copy.shortcuts.openHelp}</span>
                    </span>
                    <span className="site-mobile-menu-item-value">?</span>
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </nav>

      <button
        type="button"
        className="btn btn-sm site-chrome-button site-chrome-button-left"
        aria-label={copy.languageSwitch}
        title={copy.languageSwitch}
        onClick={switchLocale}
      >
        {nextLocaleLabel}
      </button>

      <div className="site-chrome-button site-chrome-button-right site-chrome-button-group">
        <button
          type="button"
          className="btn btn-sm site-chrome-icon-button"
          aria-label={copy.shortcuts.openHelp}
          aria-keyshortcuts="?"
          title={copy.shortcuts.openHelp}
          onClick={openShortcutsHelp}
        >
          <QuestionIcon />
        </button>
        <NightSwitch
          label={copy.themeToggle}
          lightLabel={copy.themeLight}
          darkLabel={copy.themeDark}
          systemLabel={copy.themeSystem}
          className="btn-sm site-chrome-icon-button"
        />
      </div>
    </>
  )
}

export default Header
