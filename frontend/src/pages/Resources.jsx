import { useEffect, useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import Shell from '../components/Shell'
import ImageCarousel from '../components/ImageCarousel'
import { resources as resourcesApi } from '../lib/api'
import { FALLBACK_RESOURCES } from '../lib/fallbackResources'
import { Building2, Search, Users, Clock, Sparkles } from 'lucide-react'
import { CUSTOM_IMAGES } from '../lib/customImages';
import { ResourceGridSkeleton } from '../components/Skeleton'

export function getGalleryFor(res) {
  if (!res) return []
  
  // Mapping logic
  const scene = res.scene_type?.toLowerCase() || ''
  const type = res.type?.toLowerCase() || ''
  
  let cat = 'normal'
  if (scene === 'chess' || res.name?.toLowerCase().includes('chess')) cat = 'chess'
  else if (scene === 'foosball' || res.name?.toLowerCase().includes('foosball')) cat = 'foosball'
  else if (scene === 'large' || scene === 'manager') cat = 'large'
  else if (scene === 'medium') cat = 'medium'
  else if (scene === 'cabin') cat = 'cabin'
  else if (type === 'recreation') cat = 'recreation'
  else if (type.includes('lab') || res.name?.toLowerCase().includes('lab')) cat = 'lab'


  
  const pool = CUSTOM_IMAGES[cat] || CUSTOM_IMAGES.normal || CUSTOM_IMAGES.all
  
  // Create a stable hash from the resource ID or name to ensure unique starting images
  const seed = res.id ? String(res.id) : res.name || ''
  let hash = 0
  for (let i = 0; i < seed.length; i++) {
    hash = ((hash << 5) - hash) + seed.charCodeAt(i)
    hash |= 0 // Convert to 32bit integer
  }
  
  const shift = Math.abs(hash) % (pool.length || 1)
  const rotated = [...pool.slice(shift), ...pool.slice(0, shift)]
  
  return rotated
}






export default function Resources() {
  const navigate = useNavigate()
  const [resourceList, setResourceList] = useState([])
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    (async () => {
      try {
        const res = await resourcesApi.list()
        setResourceList((res.data && res.data.length) ? res.data : FALLBACK_RESOURCES)
      } catch {
        toast.error('Failed to load resources')
        setResourceList(FALLBACK_RESOURCES)
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  const filtered = useMemo(() => {
    let result = resourceList
    if (search) {
      const q = search.toLowerCase()
      result = result.filter((r) =>
        r.name.toLowerCase().includes(q) ||
        r.type.toLowerCase().includes(q) ||
        (r.location || '').toLowerCase().includes(q),
      )
    }
    if (typeFilter !== 'all') result = result.filter((r) => r.type === typeFilter)
    return result
  }, [resourceList, search, typeFilter])

  const types = ['all', ...new Set(resourceList.map((r) => r.type))]

  if (loading) {
    return (
      <Shell>
        <ResourceGridSkeleton />
      </Shell>

    )
  }

  return (
    <Shell>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-4">
        <p className="text-brand-400 text-sm font-semibold uppercase tracking-wider mb-1">Resources</p>
        <h1 className="text-3xl font-bold text-white">Browse <span className="text-gradient">Spaces</span></h1>
      </motion.div>

      {/* Search & Filter — compact */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col sm:flex-row gap-3 mb-4"
      >
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            data-testid="resources-search"
            type="text"
            placeholder="Search resources..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-brand-500/50"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto scrollbar-thin pb-1">
          {types.map((t) => (
            <button
              key={t}
              data-testid={`filter-type-${t}`}
              onClick={() => setTypeFilter(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize whitespace-nowrap transition-all ${
                typeFilter === t
                  ? 'bg-brand-500 text-white shadow-glow-blue'
                  : 'bg-white/5 text-gray-400 hover:text-white border border-white/10'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </motion.div>

      {/* 3-column grid on large screens for better use of space */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((res, i) => {
          const images = getGalleryFor(res)
          return (
            <motion.div
              key={res.id}
              data-testid={`resource-card-${res.id}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="glass-card overflow-hidden hover-lift cursor-pointer group flex flex-row"
              onClick={() => navigate(`/resources/${res.id}`)}
            >
              {/* Horizontal card layout — image left, info right */}
              <div className="relative w-2/5 bg-ink-900 aspect-[5/4] flex-shrink-0">
                <ImageCarousel images={images} autoPlayInterval={2000} height="100%" showDots={false} />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-ink-900/30 pointer-events-none" />
                <div className="absolute top-2 left-2 flex gap-1 z-10">
                  <span className="bg-ink-900/80 backdrop-blur px-2 py-0.5 rounded text-[10px] text-white border border-white/10 capitalize">
                    {res.type}
                  </span>
                </div>
                <div className="absolute bottom-2 left-2 z-10">
                  <span className="bg-brand-500/90 backdrop-blur px-2 py-0.5 rounded text-[10px] text-white border border-white/20 capitalize flex items-center gap-1">
                    <Sparkles size={9} /> {res.scene_type}
                  </span>
                </div>
              </div>

              <div className="flex-1 p-4 flex flex-col min-w-0">
                <div className="flex items-start justify-between mb-1 gap-2">
                  <h3 className="text-base font-bold text-white group-hover:text-brand-300 transition-colors truncate">
                    {res.name}
                  </h3>
                  <span className="text-[10px] text-gray-400 bg-white/5 px-2 py-0.5 rounded flex items-center gap-1 flex-shrink-0">
                    <Users size={10} /> {res.capacity}
                  </span>
                </div>
                <p className="text-gray-400 text-xs mb-3 line-clamp-2 flex-1">{res.description}</p>
                <div className="flex items-center justify-between text-[11px] text-gray-500">
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1">
                      <Building2 size={10} className="text-brand-400" />
                      {res.location}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1">
                      <Clock size={10} className="text-brand-400" />
                      {res.avail_start}:00–{res.avail_end}:00
                    </span>
                    {res.requires_approval && (
                      <span className="text-amber-400">· approval</span>
                    )}
                  </div>
                </div>
                <div className="mt-2 text-brand-400 text-xs font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                  View details <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <div className="glass-card p-16 text-center mt-4">
          <Building2 size={48} className="text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400 text-lg">No resources found matching your criteria.</p>
          <button
            onClick={() => { setSearch(''); setTypeFilter('all') }}
            className="mt-4 text-brand-400 hover:text-brand-300"
          >
            Clear filters
          </button>
        </div>
      )}
    </Shell>
  )
}
