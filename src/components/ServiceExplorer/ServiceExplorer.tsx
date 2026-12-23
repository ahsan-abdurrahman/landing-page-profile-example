import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  Compass,
  Handshake,
  LayoutGrid,
  Layers,
  Presentation,
  RefreshCw,
  Search,
  UserRound,
  Users,
  UsersRound,
  X,
  type LucideIcon,
} from 'lucide-react'
import styles from './ServiceExplorer.module.css'

type CategoryId = 'presentasi' | 'kepemimpinan' | 'negosiasi' | 'format' | 'pendekatan'

type ServiceItem = {
  title: string
  description: string
  category: CategoryId
  icon: LucideIcon
}

type ServiceGroup = {
  heading: string
  items: ServiceItem[]
}

const CATEGORIES: { id: CategoryId | 'semua'; label: string; icon: LucideIcon }[] = [
  { id: 'semua', label: 'Semua topik', icon: LayoutGrid },
  { id: 'presentasi', label: 'Presentasi', icon: Presentation },
  { id: 'kepemimpinan', label: 'Kepemimpinan', icon: UsersRound },
  { id: 'negosiasi', label: 'Negosiasi', icon: Handshake },
  { id: 'format', label: 'Format & privat', icon: UserRound },
  { id: 'pendekatan', label: 'Pendekatan', icon: Compass },
]

const GROUPS: ServiceGroup[] = [
  {
    heading: 'Layanan populer',
    items: [
      {
        title: 'Presentasi Direksi & Keynote',
        description: 'Struktur pesan tajam dan pembukaan yang mengunci perhatian.',
        category: 'presentasi',
        icon: Presentation,
      },
      {
        title: 'Kepemimpinan & Town Hall',
        description: 'Arahan yang selaras agar tim bergerak searah.',
        category: 'kepemimpinan',
        icon: UsersRound,
      },
      {
        title: 'Negosiasi & Pitching Bisnis',
        description: 'Argumen terukur dan kendali emosi saat ditekan.',
        category: 'negosiasi',
        icon: Handshake,
      },
      {
        title: 'Sesi 1:1 Privat',
        description: 'Latihan pribadi dengan materi nyata, online atau di Jakarta.',
        category: 'format',
        icon: UserRound,
      },
    ],
  },
  {
    heading: 'Format & pendekatan',
    items: [
      {
        title: 'In-House Executive Workshop',
        description: 'Pelatihan tim eksekutif dengan kasus internal perusahaan.',
        category: 'format',
        icon: Users,
      },
      {
        title: 'Audit & Diagnostik',
        description: 'Membedah rekaman presentasi asli untuk menemukan blind spot.',
        category: 'pendekatan',
        icon: Compass,
      },
      {
        title: 'Simulasi Kasus Nyata',
        description: 'Latihan 1:1 dengan materi rapat direksi, keynote, atau pitching.',
        category: 'pendekatan',
        icon: Layers,
      },
      {
        title: 'Eksekusi & Evaluasi',
        description: 'Review pasca-presentasi untuk mengunci kebiasaan baru.',
        category: 'pendekatan',
        icon: RefreshCw,
      },
    ],
  },
]

type ServiceExplorerProps = {
  open: boolean
  onClose: () => void
}

export function ServiceExplorer({ open, onClose }: ServiceExplorerProps) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<CategoryId | 'semua'>('semua')
  const inputRef = useRef<HTMLInputElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  const filteredGroups = useMemo(() => {
    const needle = query.trim().toLowerCase()

    return GROUPS.map((group) => ({
      ...group,
      items: group.items.filter((item) => {
        const matchesCategory =
          category === 'semua' || item.category === category
        const matchesQuery =
          !needle ||
          item.title.toLowerCase().includes(needle) ||
          item.description.toLowerCase().includes(needle)
        return matchesCategory && matchesQuery
      }),
    })).filter((group) => group.items.length > 0)
  }, [query, category])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    inputRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab') return
      const panel = panelRef.current
      if (!panel) return

      const focusable = panel.querySelectorAll<HTMLElement>(
        'button, input, [href], [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  const handleClose = () => {
    setQuery('')
    setCategory('semua')
    onClose()
  }

  if (!open) return null

  return createPortal(
    <div
      className={styles.overlay}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) handleClose()
      }}
    >
      <div
        ref={panelRef}
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="layanan-title"
      >
        <h2 id="layanan-title" className="visually-hidden">
          Cari layanan dan deskripsi singkat
        </h2>

        <aside className={styles.sidebar}>
          <ul className={styles.categories} aria-label="Kategori layanan">
            {CATEGORIES.map(({ id, label, icon: Icon }) => (
              <li key={id}>
                <button
                  type="button"
                  className={`${styles.categoryButton} ${
                    category === id ? styles.categoryActive : ''
                  }`}
                  aria-pressed={category === id}
                  onClick={() => setCategory(id)}
                >
                  <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <div className={styles.main}>
          <div className={styles.searchRow}>
            <div className={styles.searchBox}>
              <Search
                className={styles.searchIcon}
                size={18}
                strokeWidth={2}
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                className={styles.searchInput}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Cari layanan dan topik..."
                aria-label="Cari layanan dan topik"
              />
              <kbd className={styles.searchHint}>Esc</kbd>
            </div>
            <button
              type="button"
              className={styles.closeButton}
              onClick={handleClose}
              aria-label="Tutup pencarian layanan"
            >
              <X size={18} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>

          <div className={styles.results}>
            {filteredGroups.length > 0 ? (
              filteredGroups.map((group) => (
                <div key={group.heading} className={styles.group}>
                  <h3 className={styles.groupHeading}>{group.heading}</h3>
                  <ul className={styles.itemList}>
                    {group.items.map((item) => {
                      const Icon = item.icon
                      return (
                        <li key={item.title} className={styles.item}>
                          <span className={styles.itemIcon} aria-hidden="true">
                            <Icon size={17} strokeWidth={1.75} />
                          </span>
                          <span className={styles.itemBody}>
                            <span className={styles.itemTitle}>
                              {item.title}
                            </span>
                            <span className={styles.itemDescription}>
                              {item.description}
                            </span>
                          </span>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))
            ) : (
              <p className={styles.empty}>
                Tidak ada layanan yang cocok dengan pencarian Anda.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
