'use client'

import Image from 'next/image'
import { GITHUB_URL } from '../constants'

const steps = [
  {
    number: '01',
    title: 'Deploy Your Server',
    description:
      'Clone the repo and run JunoPay on any Linux server, VPS, or even a Raspberry Pi. Docker support included for a one-command setup.',
    detail: '~5 minutes to get started',
    icon: (
      <Image
        src="/images/icons/icon-deploy.svg"
        alt=""
        width={28}
        height={28}
        aria-hidden="true"
      />
    ),
  },
  {
    number: '02',
    title: 'Connect Your Wallet',
    description:
      'Link your Juno Cash wallet address. JunoPay generates unique payment addresses for each invoice — funds go directly to you.',
    detail: 'No custody, ever',
    icon: (
      <svg
        className="w-[36px] h-[36px]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Start Accepting Payments',
    description:
      'Create invoices, share payment links, or embed the checkout widget in your store. Receive JUNO payments with real-time confirmations.',
    detail: 'Instant payment notifications',
    icon: (
      <svg
        className="w-[36px] h-[36px]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
        />
      </svg>
    ),
  },
]

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-24 px-6 relative bg-gray-50 dark:bg-[#0c0c0c] overflow-hidden"
    >
      {/* Orange gradient background — top-left to bottom-right */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_70%_60%_at_0%_0%,rgba(220,133,72,0.3),transparent)] dark:bg-[radial-gradient(ellipse_70%_60%_at_0%_0%,rgba(220,133,72,0.4),transparent)]" />
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_50%_40%_at_100%_100%,rgba(220,133,72,0.4),transparent)] dark:bg-[radial-gradient(ellipse_50%_40%_at_100%_100%,rgba(220,133,72,0.5),transparent)]" />

      {/* Subtle top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-[#dc8548]/20 to-transparent" />

      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#dc8548]/10 border border-[#dc8548]/20 rounded-full px-4 py-1.5 mb-4">
            <span className="text-xs text-[#dc8548] font-medium tracking-wide uppercase">Simple Setup</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white tracking-tight mb-4">
            Up and Running in <span className="gold-gradient">3 Steps</span>
          </h2>
          <p className="text-gray-500 dark:text-[#a0a0a0] text-lg max-w-xl mx-auto">
            No complicated configuration. No merchant accounts. Just deploy and start accepting payments.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-1/2 left-[16.66%] right-[16.66%] h-px bg-linear-to-r from-[#dc8548]/30 via-[#dc8548]/50 to-[#dc8548]/30 -translate-y-1/2" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div
                key={step.number}
                className="relative flex flex-col items-center text-center"
              >
                {/* Step number circle */}
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-full bg-white dark:bg-[#0a0a0a] border-2 border-[#dc8548]/40 flex items-center justify-center text-[#dc8548] z-10 relative transition-colors duration-300">
                    {step.icon}
                  </div>
                </div>

                {/* Content card */}
                <div className="card-glow bg-white/80 dark:bg-[rgba(18,18,22,0.7)] backdrop-blur-sm border border-black/9 dark:border-white/9 rounded-2xl p-6 w-full hover:border-[#dc8548]/30 transition-all duration-300">
                  <div className="text-[#dc8548]/80 text-5xl font-black mb-3 leading-none">{step.number}</div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{step.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-[#888] leading-relaxed mb-4">{step.description}</p>
                  <div className="inline-flex items-center gap-1.5 text-xs text-[#dc8548] bg-[#dc8548]/10 border border-[#dc8548]/15 rounded-full px-3 py-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#dc8548]" />
                    {step.detail}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-14">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-black/15 dark:border-white/15 hover:border-[#dc8548]/40 hover:text-[#dc8548] text-gray-600 dark:text-[#d0d0d0] px-8 py-3.5 rounded-xl text-base transition-all duration-300 bg-black/3 dark:bg-white/3 hover:bg-[#dc8548]/5"
          >
            <svg
              className="w-4 h-4"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
            </svg>
            Read the full setup guide on GitHub
          </a>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-[#dc8548]/20 to-transparent" />
    </section>
  )
}
