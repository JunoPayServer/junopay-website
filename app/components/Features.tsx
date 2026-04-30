'use client'

import Image from 'next/image'

const features = [
  {
    icon: (
      <Image
        src="/images/icons/icon-self-hosted.svg"
        alt="Self-Hosted"
        width={24}
        height={24}
      />
    ),
    title: 'Self-Hosted',
    description:
      'Deploy on your own server or VPS. You control the infrastructure, the data, and the uptime. No reliance on third-party services.',
    tag: 'Full Control',
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
        />
      </svg>
    ),
    title: 'Non-Custodial',
    description:
      'Funds go directly to your wallet — JunoPay never holds or touches your JUNO. True peer-to-peer payments.',
    tag: 'Your Keys',
  },
  {
    icon: (
      <Image
        src="/images/icons/icon-zero-fees.svg"
        alt="Zero Fees"
        width={24}
        height={24}
      />
    ),
    title: 'Zero Fees',
    description: 'No platform fees, no processing fees, no hidden charges. Keep 100% of every payment you receive.',
    tag: '0% Fee',
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
        />
      </svg>
    ),
    title: 'Open Source',
    description:
      'Fully auditable codebase on GitHub. Contribute, fork, or inspect — complete transparency, no black boxes.',
    tag: 'MIT License',
  },
  {
    icon: (
      <Image
        src="/images/icons/icon-privacy-focused.svg"
        alt="Privacy-Focused"
        width={18}
        height={18}
      />
    ),
    title: 'Privacy-Focused',
    description: 'No KYC, no accounts, no surveillance. Your payment data stays on your server, visible only to you.',
    tag: 'No KYC',
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
    title: 'Censorship-Resistant',
    description: 'No central authority can freeze your account, reverse a transaction, or block your payments.',
    tag: 'Unstoppable',
  },
]

export default function Features() {
  return (
    <section
      id="features"
      className="py-24 px-6 relative bg-gray-50 dark:bg-[#0a0a0a]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#dc8548]/10 border border-[#dc8548]/20 rounded-full px-4 py-1.5 mb-4">
            <span className="text-xs text-[#dc8548] font-medium tracking-wide uppercase">Why JunoPay</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white tracking-tight mb-4">
            Built for <span className="gold-gradient">Sovereignty</span>
          </h2>
          <p className="text-gray-500 dark:text-[#a0a0a0] text-lg max-w-xl mx-auto">
            Everything you need to accept Juno Cash — and nothing you don&apos;t.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className="card-glow relative bg-white/80 dark:bg-[rgba(18,18,22,0.7)] backdrop-blur-sm border border-black/9 dark:border-white/9 rounded-2xl p-6 hover:border-[#dc8548]/30 transition-all duration-300"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              {/* Tag */}
              <div className="absolute top-4 right-4">
                <span className="text-[10px] font-medium text-[#dc8548] bg-[#dc8548]/10 border border-[#dc8548]/20 rounded-full px-2 py-0.5">
                  {feature.tag}
                </span>
              </div>

              {/* Icon */}
              <div className="w-11 h-11 rounded-xl bg-[#dc8548]/10 border border-[#dc8548]/20 flex items-center justify-center text-[#dc8548] mb-4 group-hover:bg-[#dc8548]/15 transition-colors duration-300">
                {feature.icon}
              </div>

              {/* Content */}
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-500 dark:text-[#888] leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
