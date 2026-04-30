'use client'

import Image from 'next/image'
import { Fragment } from 'react'
import { GITHUB_URL, DEMO_URL } from '../constants'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(220,133,72,0.12),transparent)]" />
        <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#dc8548]/6 blur-[140px]" />
        {/* Decorative orange circles */}
        <div
          className="animate-float-slow absolute -bottom-32 -left-24 w-[250px] h-[250px] lg:w-[500px] lg:h-[500px] rounded-full bg-[#dc8548]/18 dark:bg-[#dc8548]/15 blur-sm"
          style={{ animationDuration: '9s' }}
        />
        <div
          className="animate-float hidden lg:block absolute top-16 right-[3%] w-[125px] h-[125px] lg:w-[250px] lg:h-[250px] rounded-full bg-[#dc8548]/30 dark:bg-[#dc8548]/40 blur-md"
          style={{ animationDuration: '8s', animationDelay: '1.2s' }}
        />
        <div
          className="animate-float-reverse absolute top-1/3 left-2/5 w-[60px] h-[60px] lg:w-[120px] lg:h-[120px] rounded-full bg-[#dc8548]/8 dark:bg-[#dc8548]/30 blur-sm"
          style={{ animationDuration: '3s', animationDelay: '0.4s' }}
        />
        <div
          className="animate-float-reverse absolute bottom-1/4 right-1/4 w-[30px] h-[30px] lg:w-[60px] lg:h-[60px] rounded-full bg-[#dc8548]/12 dark:bg-[#dc8548]/30 blur-sm"
          style={{ animationDuration: '5s', animationDelay: '2.1s' }}
        />
        <div
          className="animate-float absolute bottom-60 lg:bottom-0 right-[5%] lg:right-1/3 w-[70px] h-[70px] lg:w-[140px] lg:h-[140px] rounded-full bg-[#dc8548]/60 dark:bg-[#dc8548]/50 blur-md"
          style={{ animationDuration: '8s', animationDelay: '0.7s' }}
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-20 lg:py-32 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center">
        {/* Left — text content */}
        <div className="text-center lg:text-left">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-[#dc8548]/10 border border-[#dc8548]/20 rounded-full px-4 py-1.5 mb-4 lg:mb-8 opacity-0 animate-fade-in animate-delay-100">
            <span className="w-2 h-2 rounded-full bg-[#dc8548] animate-pulse" />
            <span className="text-xs text-[#dc8548] font-medium tracking-wide uppercase">
              Juno Cash Payment Processor
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-3 lg:mb-6 opacity-0 animate-fade-in-up animate-delay-200 text-gray-900 dark:text-white">
            Accept <span className="gold-gradient">Juno Cash</span>
            <br />
            on Your Terms
          </h1>

          {/* Sub Headline */}
          <div className="relative">
            <div
              className="animate-float lg:hidden absolute -top-4 -right-4 w-[125px] h-[125px] rounded-full bg-[#dc8548]/30 dark:bg-[#dc8548]/40 blur-md pointer-events-none"
              style={{ animationDuration: '8s', animationDelay: '1.2s' }}
            />
            <p className="text-base lg:text-lg text-gray-500 dark:text-[#a0a0a0] mb-5 lg:mb-10 leading-relaxed opacity-0 animate-fade-in-up animate-delay-300">
              JunoPay is a self-hosted, non-custodial payment processor for Juno Cash. Zero fees. No third parties.
              Complete financial sovereignty.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-row items-center justify-center lg:justify-start lg:items-start gap-3 mb-5 lg:mb-14 opacity-0 animate-fade-in-up animate-delay-400">
            <a
              href={DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold text-black font-semibold px-5 py-3 lg:px-8 lg:py-3.5 rounded-xl text-sm lg:text-base flex-1 sm:flex-none text-center"
            >
              Live Demo →
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 border border-black/15 dark:border-white/15 hover:border-[#dc8548]/40 hover:text-[#dc8548] text-gray-600 dark:text-[#d0d0d0] px-5 py-3 lg:px-8 lg:py-3.5 rounded-xl text-sm lg:text-base transition-all duration-300 flex-1 sm:flex-none bg-black/3 dark:bg-white/3 hover:bg-[#dc8548]/5"
            >
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
              </svg>
              <span className="hidden sm:inline">View on </span>GitHub
            </a>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-center lg:justify-start gap-6 lg:gap-10 opacity-0 animate-fade-in-up animate-delay-500">
            {[
              { value: '0%', label: 'Fees' },
              { value: '100%', label: 'Open Source' },
              { value: 'Self-Hosted', label: 'You Own Your Server' },
            ].map((stat, i) => (
              <Fragment key={stat.label}>
                <div className="text-center">
                  <div className="text-base lg:text-2xl font-bold text-[#dc8548]">{stat.value}</div>
                  <div className="text-xs text-gray-400 dark:text-[#666] mt-1">{stat.label}</div>
                </div>
                {i < 2 && <div className="h-8 w-px bg-black/10 dark:bg-white/10" />}
              </Fragment>
            ))}
          </div>
        </div>

        {/* Right — product screenshot */}
        <div className="flex items-center justify-center opacity-0 animate-fade-in">
          <div className="relative">
            {/* Light mode */}
            <Image
              src="/images/screenshots/payment-screen-light.png"
              alt="JunoPay payment screen"
              width={280}
              height={210}
              className="relative rounded-2xl block dark:hidden w-[220px] lg:w-[280px] h-auto shadow-pulse"
              priority
            />
            {/* Dark mode */}
            <Image
              src="/images/screenshots/payment-screen-dark.png"
              alt="JunoPay payment screen"
              width={280}
              height={210}
              className="relative rounded-2xl hidden dark:block w-[220px] lg:w-[280px] h-auto shadow-pulse"
              priority
            />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in animate-delay-600">
        <div className="flex flex-col items-center gap-1 text-gray-300 dark:text-[#444]">
          <span className="text-xs">Scroll</span>
          <svg
            className="w-4 h-4 animate-bounce"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>
    </section>
  )
}
