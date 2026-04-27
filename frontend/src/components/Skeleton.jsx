import { motion } from 'framer-motion'

export default function Skeleton({ className = '', height = '1rem', width = '100%', borderRadius = '0.5rem' }) {
  return (
    <motion.div
      initial={{ opacity: 0.3 }}
      animate={{ opacity: [0.3, 0.6, 0.3] }}
      transition={{ 
        duration: 1.5, 
        repeat: Infinity, 
        ease: "easeInOut" 
      }}
      className={`bg-white/5 border border-white/5 ${className}`}
      style={{ height, width, borderRadius }}
    />
  )
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-8 animate-pulse-slow">
      {/* Hero Skeleton */}
      <div className="h-48 bg-white/5 rounded-3xl border border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-shimmer" />
      </div>

      {/* KPI Grid Skeleton */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="h-32 bg-white/5 rounded-2xl border border-white/5" />
        ))}
      </div>

      <div className="space-y-4">
        <div className="h-8 w-48 bg-white/5 rounded-lg" />
        <div className="grid grid-cols-2 gap-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-[280px] bg-white/5 rounded-3xl border border-white/5" />
          ))}

        </div>
      </div>


    </div>
  )
}

export function ResourceGridSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[1, 2, 3, 4, 5, 6].map(i => (
        <div key={i} className="h-[400px] bg-white/5 rounded-3xl border border-white/5 overflow-hidden">
           <div className="h-48 bg-white/10" />
           <div className="p-6 space-y-3">
             <div className="h-6 w-2/3 bg-white/10 rounded-lg" />
             <div className="h-4 w-full bg-white/5 rounded-lg" />
             <div className="h-4 w-1/2 bg-white/5 rounded-lg" />
           </div>
        </div>
      ))}
    </div>
  )
}

export function RoomDetailSkeleton() {
  return (
    <div className="space-y-6">
      <div className="h-10 w-1/4 bg-white/5 rounded-lg mb-6" />
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 h-[600px]">
        <div className="lg:col-span-3 space-y-4">
          <div className="h-3/4 bg-white/5 rounded-3xl border border-white/5" />
          <div className="h-1/4 bg-white/5 rounded-3xl border border-white/5" />
        </div>
        <div className="lg:col-span-2 space-y-4">
          <div className="h-1/2 bg-white/5 rounded-3xl border border-white/5" />
          <div className="h-1/2 bg-white/5 rounded-3xl border border-white/5" />
        </div>
      </div>
    </div>
  )
}

export function BookingSkeleton() {
  return (
    <div className="space-y-4">
      {[1, 2, 3, 4].map(i => (
        <div key={i} className="h-24 bg-white/5 rounded-2xl border border-white/5" />
      ))}
    </div>
  )
}

