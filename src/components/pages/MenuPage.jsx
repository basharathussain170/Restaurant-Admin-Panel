
import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { MdSearch } from 'react-icons/md'
// import { menuService } from '../../services'

// ── Custom SVG Icons ──────────────────────────────────────
const ShapesIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
    <path d="M5 3L9.5 10H0.5L5 3Z" stroke="#D4820A" strokeWidth="1.5" fill="none" strokeLinejoin="round" transform="translate(1, 1)"/>
    <rect x="13" y="2" width="8" height="7" rx="1" stroke="#D4820A" strokeWidth="1.5" fill="none"/>
    <circle cx="6" cy="17" r="4" stroke="#D4820A" strokeWidth="1.5" fill="none"/>
    <rect x="13" y="13" width="8" height="8" rx="1" stroke="#D4820A" strokeWidth="1.5" fill="none"/>
  </svg>
)

const PizzaIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
    <path d="M12 2L2 19h20L12 2z" stroke="#D4820A" strokeWidth="1.5" fill="none" strokeLinejoin="round"/>
    <circle cx="9" cy="13" r="1.2" fill="#D4820A"/>
    <circle cx="13" cy="15" r="1.2" fill="#D4820A"/>
    <circle cx="12" cy="10" r="1" fill="#D4820A"/>
  </svg>
)

// ── Circular Stat Card ────────────────────────────────────
const StatCard = ({ icon: Icon, label, value }) => {
  const r = 42
  const circ = 2 * Math.PI * r
  const dash = circ * 0.78

  return (
    <div className="flex items-center gap-5 p-6 rounded-2xl" style={{ background: '#F2EDE4', width: 280 }}>
      {/* Circle */}
      <div className="relative flex-shrink-0" style={{ width: 100, height: 100 }}>
        <svg width="100" height="100" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r={r} fill="none" stroke="#E2D9C8" strokeWidth="8" />
          <circle
            cx="50" cy="50" r={r}
            fill="none"
            stroke="#D4820A"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={circ - dash}
            transform="rotate(-90 50 50)"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <Icon />
        </div>
      </div>

      {/* Text */}
      <div>
        <p
          className="text-gray-500 leading-snug"
          style={{ fontFamily: 'Cinzel, serif', fontSize: 13, letterSpacing: '0.03em' }}
        >
          {label}
        </p>
        <p
          className="font-bold mt-1"
          style={{ fontFamily: 'Lato, sans-serif', fontSize: 30, color: '#111' }}
        >
          {value}
        </p>
      </div>
    </div>
  )
}

// ── Main Menu Component ───────────────────────────────────
const MenuPage = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [categories, setCategories] = useState([])
  const [foodItems, setFoodItems] = useState([])

  const isFood = location.pathname === '/menu/food-items'
  const activeTab = isFood ? 'Food Items' : 'Categories'

  useEffect(() => {
    // ── Replace with real API when backend ready ──
    // menuService.getCategories().then(setCategories)
    // menuService.getFoodItems().then(setFoodItems)
    setCategories([])
    setFoodItems([])
  }, [])

  return (
    <div>

      {/* ── Section Title ── */}
      <div className="mb-6">
        <h1
          className="font-bold"
          style={{ fontFamily: 'Cinzel, serif', fontSize: 22, color: '#111', letterSpacing: '0.03em' }}
        >
          Manage Menu
        </h1>
        <div
          className="mt-2"
          style={{ height: 2, background: 'linear-gradient(to right, #D4820A, #F5A623 50%, transparent)' }}
        />
      </div>

      {/* ── Tabs + Search ── */}
      <div className="flex items-end justify-between flex-wrap gap-3 mb-6">

        {/* Tabs */}
        <div className="flex gap-6">
          {['Categories', 'Food Items'].map((tab) => (
            <button
              key={tab}
              onClick={() => navigate(tab === 'Categories' ? '/menu/category' : '/menu/food-items')}
              className="pb-2 text-sm font-semibold transition-all border-b-2"
              style={{
                fontFamily: 'Cinzel, serif',
                fontSize: 13,
                letterSpacing: '0.05em',
                cursor: 'pointer',
                background: 'transparent',
                border: 'none',
                borderBottom: activeTab === tab ? '2px solid #D4820A' : '2px solid transparent',
                color: activeTab === tab ? '#D4820A' : '#999',
                paddingBottom: 8,
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative" style={{ width: 340 }}>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search"
            className="w-full rounded-xl outline-none text-sm"
            style={{
              background: '#F0EBE1',
              border: 'none',
              padding: '11px 44px 11px 16px',
              fontFamily: 'Lato, sans-serif',
              fontSize: 14,
              color: '#555',
            }}
          />
          <MdSearch
            size={22}
            className="absolute"
            style={{ right: 12, top: '50%', transform: 'translateY(-50%)', color: '#aaa' }}
          />
        </div>
      </div>

      {/* ── Stat Cards ── */}
      <div className="flex gap-4 mb-6 flex-wrap">
        <StatCard icon={ShapesIcon} label="Total Categories" value={categories.length} />
        <StatCard icon={PizzaIcon} label="Total Food Items" value={foodItems.length} />
      </div>

      {/* ── Table ── */}
      {activeTab === 'Categories' ? (
        <div>
          <div
            className="grid rounded-xl"
            style={{ gridTemplateColumns: '1fr 2fr 1fr', background: '#D4820A' }}
          >
            {['Category Id', 'Category Title', 'Image'].map((col, i) => (
              <div
                key={i}
                className="text-white"
                style={{
                  padding: '13px 20px',
                  fontFamily: 'Cinzel, serif',
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                }}
              >
                {col}
              </div>
            ))}
          </div>

          {categories.length === 0 && (
            <div
              className="text-center py-16"
              style={{ fontFamily: 'Cinzel, serif', fontSize: 14, color: '#bbb', letterSpacing: '0.1em', textTransform: 'uppercase' }}
            >
              No Categories Found
            </div>
          )}
        </div>
      ) : (
        <div>
          <div
            className="grid rounded-xl"
            style={{ gridTemplateColumns: '1fr 2fr 1fr 1fr', background: '#D4820A' }}
          >
            {['Item Id', 'Item Name', 'Category', 'Price'].map((col, i) => (
              <div
                key={i}
                className="text-white"
                style={{
                  padding: '13px 20px',
                  fontFamily: 'Cinzel, serif',
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                }}
              >
                {col}
              </div>
            ))}
          </div>

          {foodItems.length === 0 && (
            <div
              className="text-center py-16"
              style={{ fontFamily: 'Cinzel, serif', fontSize: 14, color: '#bbb', letterSpacing: '0.1em', textTransform: 'uppercase' }}
            >
              No Food Items Found
            </div>
          )}
        </div>
      )}

    </div>
  )
}

export default MenuPage
