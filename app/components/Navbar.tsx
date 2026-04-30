'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useTheme } from './ThemeProvider'
import { GITHUB_URL, DEMO_URL, NAV_LINKS } from '../constants'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { toggle } = useTheme()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = NAV_LINKS

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 dark:bg-[#0a0a0a]/95 backdrop-blur-md border-b border-[#dc8548]/30'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-1 group"
          >
            <Image
              src="/images/logos/juno-pay-server-logo-round.svg"
              alt="JunoPay logo"
              width={32}
              height={32}
            />
            <span className="font-semibold text-gray-900 dark:text-white text-lg -translate-y-0.5">
              Juno<span className="text-[#dc8548]">Pay</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-gray-500 dark:text-[#a0a0a0] hover:text-[#dc8548] transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA buttons + theme toggle */}
          <div className="hidden md:flex items-center gap-3">
            {/* Theme toggle */}
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className="w-9 h-9 flex items-center justify-center rounded-lg text-gray-500 dark:text-[#a0a0a0] hover:text-gray-900 dark:hover:text-white border border-black/10 dark:border-white/10 hover:border-black/30 dark:hover:border-white/30 transition-all duration-200 cursor-pointer"
            >
              {/* Sun — dark mode */}
              <svg
                className="w-4 h-4 hidden dark:block"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z"
                />
              </svg>
              {/* Moon — light mode */}
              <svg
                className="w-4 h-4 block dark:hidden"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                />
              </svg>
            </button>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-500 dark:text-[#a0a0a0] hover:text-gray-900 dark:hover:text-white border border-black/10 dark:border-white/10 hover:border-black/30 dark:hover:border-white/30 px-4 py-2 rounded-lg transition-all duration-200"
            >
              GitHub
            </a>
            <a
              href={DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-black font-medium btn-gold px-4 py-2 rounded-lg"
            >
              Live Demo
            </a>
          </div>

          {/* Mobile right side: theme toggle + menu button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className="w-9 h-9 flex items-center justify-center rounded-lg text-gray-500 dark:text-[#a0a0a0] hover:text-gray-900 dark:hover:text-white cursor-pointer"
            >
              <svg
                className="w-4 h-4 hidden dark:block"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z"
                />
              </svg>
              <svg
                className="w-4 h-4 block dark:hidden"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                />
              </svg>
            </button>
            <button
              className="relative w-6 h-6 text-gray-500 dark:text-[#a0a0a0] hover:text-gray-900 dark:hover:text-white"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {/* Hamburger */}
              <svg
                className={`absolute inset-0 w-6 h-6 transition-all duration-300 ${menuOpen ? 'opacity-0 rotate-90' : 'opacity-100 rotate-0'}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
              {/* Close */}
              <svg
                className={`absolute inset-0 w-6 h-6 transition-all duration-300 ${menuOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-90'}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className="md:hidden fixed top-0 left-0 h-full w-72 z-60 flex flex-col transition-transform duration-300 ease-in-out border-r border-black/10 dark:border-white/10 bg-[#fafaf8] dark:bg-[#0a0a0a]"
        style={{ transform: menuOpen ? 'translateX(0)' : 'translateX(-100%)' }}
      >
        <div className="flex items-center h-[68px] px-6 border-b border-black/5 dark:border-white/5 shrink-0">
          <span className="font-semibold text-gray-900 dark:text-white">Menu</span>
        </div>
        <div className="flex flex-col gap-1 px-4 py-6 flex-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm text-gray-500 dark:text-[#a0a0a0] hover:text-[#dc8548] hover:bg-black/5 dark:hover:bg-white/5 px-3 py-3 rounded-lg transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex flex-col gap-2 px-4 pb-8 border-t border-black/5 dark:border-white/5 pt-4">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-center text-gray-500 dark:text-[#a0a0a0] border border-black/10 dark:border-white/10 px-4 py-2 rounded-lg"
          >
            GitHub
          </a>
          <a
            href={DEMO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-center text-black font-medium btn-gold px-4 py-2 rounded-lg"
          >
            Live Demo
          </a>
        </div>
      </div>
    </>
  )
}
