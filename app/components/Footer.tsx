'use client'

import Image from 'next/image'
import { GITHUB_URL, DEMO_URL, GITHUB_WIKI_URL, GITHUB_ISSUES_URL, GITHUB_PULLS_URL, NAV_LINKS } from '../constants'

const footerLinks = {
  JunoPay: [
    { label: 'Live Demo', href: DEMO_URL },
    { label: 'GitHub', href: GITHUB_URL },
    ...NAV_LINKS.map(({ href, label }) => ({ label, href })),
  ],
  'Juno Cash': [
    { label: 'Juno Cash', href: 'https://juno.cash' },
    { label: 'Juno Wallet', href: 'https://thejunowallet.com' },
    { label: 'Community', href: 'https://discord.gg/junocash' },
  ],
  Resources: [
    { label: 'Documentation', href: GITHUB_WIKI_URL },
    { label: 'Report an Issue', href: GITHUB_ISSUES_URL },
    { label: 'Contribute', href: GITHUB_PULLS_URL },
  ],
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative bg-gray-100 dark:bg-[#080808] border-t border-black/8 dark:border-white/8 pt-16 pb-8 px-6">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-[#dc8548]/30 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <a
              href="#"
              className="flex items-center gap-2 mb-4"
            >
              <Image
                src="/images/logos/juno-pay-server-logo-round.svg"
                alt="JunoPay logo"
                width={32}
                height={32}
              />
              <span className="font-semibold text-gray-900 dark:text-white text-lg">
                Juno<span className="text-[#dc8548]">Pay</span>
              </span>
            </a>
            <p className="text-sm text-gray-500 dark:text-[#666] leading-relaxed mb-5">
              A self-hosted, non-custodial payment processor for Juno Cash.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-black/5 dark:bg-white/5 border border-black/8 dark:border-white/8 flex items-center justify-center text-gray-500 dark:text-[#888] hover:text-[#dc8548] dark:hover:text-[#dc8548] hover:border-[#dc8548]/30 dark:hover:border-[#dc8548]/30 transition-all duration-200"
                aria-label="GitHub"
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">{group}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="text-sm text-gray-500 dark:text-[#666] hover:text-[#dc8548] transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-black/5 dark:border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-400 dark:text-[#444]">© {year} JunoPay. Open source under the MIT License.</p>
          <div className="flex items-center gap-1.5 text-xs text-gray-400 dark:text-[#444]">
            <span className="w-2 h-2 rounded-full bg-[#4ade80] animate-pulse" />
            Built for the Juno Cash ecosystem
          </div>
        </div>
      </div>
    </footer>
  )
}
