'use client'

import Image from 'next/image'
import { GITHUB_URL } from '../constants'

const endpoints = [
  { method: 'POST', path: '/api/invoices', desc: 'Create a new payment invoice' },
  { method: 'GET', path: '/api/invoices/:id', desc: 'Get invoice status & details' },
  { method: 'GET', path: '/api/invoices', desc: 'List all invoices with filters' },
  { method: 'POST', path: '/api/webhooks', desc: 'Register webhook for payment events' },
]

const integrations = [
  { name: 'REST API', icon: '/images/icons/icon-rest-api.svg', desc: 'Full REST API with JSON responses' },
  { name: 'Webhooks', icon: '/images/icons/icon-webhooks.svg', desc: 'Real-time payment event callbacks' },
  { name: 'Database Plugins', icon: '/images/icons/icon-database-plugins.svg', desc: 'MySQL, Postgres, Mongo & more' },
  {
    name: 'Completely Keyless',
    icon: '/images/icons/icon-complete-keyless.svg',
    desc: 'No keys or secret data needed',
  },
]

export default function API() {
  return (
    <section
      id="api"
      className="py-24 px-6 relative bg-[linear-gradient(to_bottom,transparent,rgba(220,133,72,0.3))] dark:bg-[linear-gradient(to_bottom,transparent,rgba(220,133,72,0.4))]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#dc8548]/10 border border-[#dc8548]/20 rounded-full px-4 py-1.5 mb-4">
            <span className="text-xs text-[#dc8548] font-medium tracking-wide uppercase">Developer Ready</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white tracking-tight mb-4">
            Powerful <span className="gold-gradient">API & Integrations</span>
          </h2>
          <p className="text-gray-500 dark:text-[#a0a0a0] text-lg max-w-xl mx-auto">
            JunoPay exposes a clean REST API so you can integrate Juno Cash payments into any application or
            e-commerce platform.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* API endpoint preview */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-5">REST API Endpoints</h3>
            <div className="bg-gray-50 dark:bg-[#0d0d0d] border border-black/8 dark:border-white/8 rounded-2xl overflow-hidden">
              {/* Terminal header */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-black/8 dark:border-white/8 bg-gray-100 dark:bg-[#111]">
                <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <div className="w-3 h-3 rounded-full bg-[#28c840]" />
                <span className="text-xs text-gray-400 dark:text-[#555] ml-2 font-mono">JunoPay API</span>
              </div>

              {/* Endpoints table */}
              <table className="w-full font-mono text-sm" aria-label="API endpoints">
                <thead>
                  <tr className="border-b border-black/8 dark:border-white/8">
                    <th scope="col" className="text-left text-xs text-gray-400 dark:text-[#555] font-medium px-5 py-2.5 w-20">
                      Method
                    </th>
                    <th scope="col" className="text-left text-xs text-gray-400 dark:text-[#555] font-medium px-3 py-2.5">URI</th>
                    <th scope="col" className="text-left text-xs text-gray-400 dark:text-[#555] font-medium px-3 py-2.5 hidden sm:table-cell">
                      Description
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {endpoints.map((ep) => (
                    <tr
                      key={`${ep.method}-${ep.path}`}
                      className="border-b border-black/4 dark:border-white/4 last:border-0 hover:bg-black/2 dark:hover:bg-white/2 transition-colors"
                    >
                      <td className="px-5 py-3">
                        <span
                          className={`text-xs font-bold px-2 py-0.5 rounded ${
                            ep.method === 'POST' ? 'bg-[#dc8548]/15 text-[#dc8548]' : 'bg-[#4ade80]/10 text-[#4ade80]'
                          }`}
                        >
                          {ep.method}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-gray-700 dark:text-[#d0d0d0] text-xs">{ep.path}</td>
                      <td className="px-3 py-3 text-gray-400 dark:text-[#555] text-xs hidden sm:table-cell">
                        {ep.desc}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Sample response */}
              <div className="border-t border-black/8 dark:border-white/8 p-5">
                <div className="text-xs text-gray-400 dark:text-[#555] mb-2 font-mono">{'// Sample response'}</div>
                <pre className="text-xs text-gray-500 dark:text-[#888] leading-relaxed font-mono overflow-x-auto">{`{
  "id": "inv_jno_7x9k2m",
  "status": "confirmed",
  "amount": "10.00",
  "currency": "JUNO",
  "address": "juno1q9xy...",
  "confirmations": 3
}`}</pre>
              </div>
            </div>
          </div>

          {/* Integration tiles */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-5">Integration Options</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {integrations.map((item) => (
                <div
                  key={item.name}
                  className="card-glow bg-white/80 dark:bg-[rgba(18,18,22,0.7)] backdrop-blur-sm border border-black/9 dark:border-white/9 rounded-xl p-5 hover:border-[#dc8548]/30 transition-all duration-300"
                >
                  <Image
                    src={item.icon}
                    alt={item.name}
                    width={32}
                    height={32}
                    className="mb-3"
                  />
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">{item.name}</h4>
                  <p className="text-xs text-gray-400 dark:text-[#666]">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Open-source callout */}
            <div className="card-glow bg-white/80 dark:bg-[rgba(18,18,22,0.7)] backdrop-blur-sm border border-black/9 dark:border-white/9 rounded-xl p-5 hover:border-[#dc8548]/30 transition-all duration-300">
              <svg
                className="w-8 h-8 mb-3 text-[#dc8548]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
              <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">Fully Extensible</h4>
              <p className="text-xs text-gray-400 dark:text-[#666] mb-2">
                Open source — build custom integrations or adapt JunoPay to any workflow.
              </p>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#dc8548] hover:underline"
              >
                Explore the source →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
