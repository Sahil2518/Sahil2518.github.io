import React from 'react'
import { motion } from 'framer-motion'
import { ShoppingBag, Database, CreditCard, ShieldCheck, Calendar, CheckCircle2 } from 'lucide-react'
import { CrochetStoriesVisual } from '../components/ThemedVisualDioramas'
import { MaskedReveal, EDITORIAL_EASE } from '../components/EffectsPrimitives'
import { CardTilt } from '../components/CardTilt'

interface CrochetStoriesRealmProps {
  onBack: () => void
  onNext: () => void
}

export const CrochetStoriesRealm: React.FC<CrochetStoriesRealmProps> = ({ onBack, onNext }) => {
  const stack = [
    'Next.js 16',
    'React 19',
    'Prisma ORM',
    'PostgreSQL',
    'Razorpay API',
    'JWT Auth',
    'bcryptjs',
    'next-pwa',
  ]

  return (
    <div className="space-y-8 sm:space-y-12 py-4 sm:py-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
        className="flex flex-wrap items-center justify-between gap-2.5 border-b border-white/[0.08] pb-4"
      >
        <button
          type="button"
          onClick={onBack}
          className="px-3.5 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-mono text-zinc-300 hover:text-white transition-colors cursor-pointer"
        >
          Back to World Hub
        </button>

        <button
          type="button"
          onClick={onNext}
          className="px-3.5 py-1.5 rounded-full bg-orange-500/10 hover:bg-orange-500/20 border border-orange-500/30 text-xs font-mono text-orange-300 hover:text-orange-200 transition-colors cursor-pointer"
        >
          Next Chamber: 06 · Technical Skills &amp; Stack
        </button>
      </motion.div>

      <div className="space-y-3">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono text-rose-300"
        >
          <ShoppingBag className="w-3.5 h-3.5 text-rose-400" />
          <span>05 · FULL-STACK E-COMMERCE &amp; PWA PLATFORM</span>
        </motion.div>

        <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
          <MaskedReveal immediate>Crochet Stories</MaskedReveal>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.08, ease: EDITORIAL_EASE }}
          className="flex flex-wrap items-center gap-3 text-xs text-zinc-400 font-mono"
        >
          <span className="text-zinc-100 font-semibold">Handmade Storefront &amp; Admin CRM</span>
          <span>·</span>
          <span className="text-emerald-400 font-medium">Next.js 16 + Prisma PostgreSQL</span>
          <span>·</span>
          <span className="text-orange-300 flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            2026 Build
          </span>
        </motion.div>
      </div>

      {/* Interactive E-Commerce Storefront Simulator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
      >
        <CrochetStoriesVisual />
      </motion.div>

      {/* Architecture Deep Dives */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
        >
          <CardTilt className="glass-panel-dark p-5 sm:p-6 rounded-2xl space-y-3 h-full">
            <div className="flex items-center gap-2.5">
              <Database className="w-5 h-5 text-rose-400" />
              <h3 className="text-base font-semibold text-white">10-Model Prisma Schema &amp; Search</h3>
            </div>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              Modeled relational PostgreSQL tables via Prisma ORM across <span className="text-white">Admin</span>,{' '}
              <span className="text-white">User</span>, <span className="text-white">Address</span>,{' '}
              <span className="text-white">Category</span>, <span className="text-white">Product</span>,{' '}
              <span className="text-white">Order</span>, <span className="text-white">Review</span>,{' '}
              <span className="text-white">Wishlist</span>, and <span className="text-white">SiteSettings</span> with backend category/tag search, customer ratings, and wishlist sync.
            </p>
          </CardTilt>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.08, ease: EDITORIAL_EASE }}
        >
          <CardTilt className="glass-panel-dark p-5 sm:p-6 rounded-2xl space-y-3 h-full">
            <div className="flex items-center gap-2.5">
              <CreditCard className="w-5 h-5 text-amber-400" />
              <h3 className="text-base font-semibold text-white">Razorpay Checkout, Admin Auth &amp; PWA</h3>
            </div>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              Integrated <span className="text-white">Razorpay</span> INR order creation alongside Cash-on-Delivery and dynamic free shipping above INR 999, guarded Admin credential management with JWT role enforcement + <span className="text-white">bcryptjs</span> current-password checks, and <span className="text-white">next-pwa</span> for mobile installability and Android TWA packaging.
            </p>
          </CardTilt>
        </motion.div>
      </div>

      {/* Verified Capabilities & Stack */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
        className="glass-panel-dark p-5 sm:p-6 rounded-2xl space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Production Architecture Modules</span>
          </div>
          <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" /> Verified Full-Stack Codebase
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {stack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono text-zinc-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
